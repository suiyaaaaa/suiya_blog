import { h } from "preact"

function mountTrefoilClient() {
  "use strict"

  var TAU = Math.PI * 2
  var STORAGE_KEY = "trefoil-bg-enabled"
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  var instance = null
  var toggleButton = null

  function readEnabled() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) !== "0"
    } catch (e) {
      return true
    }
  }

  function saveEnabled(on) {
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? "1" : "0")
    } catch (e) {}
  }

  function syncToggle() {
    if (!toggleButton) return

    var on = readEnabled()
    toggleButton.textContent = ""
    toggleButton.setAttribute("aria-pressed", on ? "true" : "false")
    toggleButton.setAttribute(
      "aria-label",
      on ? "关闭背景图案" : "开启背景图案"
    )
    toggleButton.title = on ? "关闭背景图案" : "开启背景图案"
  }

  function ensureToggle() {
    if (toggleButton && toggleButton.isConnected) {
      syncToggle()
      return
    }

    toggleButton = document.createElement("button")
    toggleButton.type = "button"
    toggleButton.className = "trefoil-toggle"
    toggleButton.setAttribute("aria-label", "切换背景图案")
    toggleButton.addEventListener("click", function (event) {
      event.preventDefault()
      event.stopPropagation()

      var next = !readEnabled()
      saveEnabled(next)

      if (next) {
        if (!instance && document.querySelector(".trefoil-bg-anchor")) {
          startInstance()
        }
      } else {
        stopInstance()
      }

      syncToggle()
    })

    document.body.appendChild(toggleButton)
    syncToggle()
  }

  function removeToggle() {
    if (toggleButton && toggleButton.isConnected) {
      toggleButton.remove()
    }
    toggleButton = null
  }

  function stopInstance() {
    if (!instance) return
    var old = instance
    instance = null
    old.destroy()
  }

  function startInstance() {
    if (instance || !readEnabled()) return

    var canvas = document.createElement("canvas")
    canvas.className = "trefoil-bg-canvas"
    canvas.setAttribute("aria-hidden", "true")
    document.body.insertBefore(canvas, document.body.firstChild)

    var ctx = canvas.getContext("2d")
    if (!ctx) {
      canvas.remove()
      return
    }

    var started = !reduceMotion
    var rotating = !reduceMotion
    var mobile = window.innerWidth < 760
    var count = mobile ? 600 : 1600
    var theme =
      document.documentElement.getAttribute("saved-theme") === "dark"
        ? "dark"
        : "light"

    var particles = []
    var stars = []
    var W = 0
    var H = 0
    var centerX = 0
    var centerY = 0
    var scale = 1
    var dpr = 1
    var time = 0
    var autoAngle = 0
    var lastTs = 0
    var rafId = 0
    var pointerX = 0
    var pointerY = 0
    var rotationX = 0
    var rotationY = 0

    var textPaths = { normal: null, fixed: null }
    var textMaskRaf = 0
    var textMaskTimer = 0
    var destroyed = false

    function getTrefoil(i) {
      var u = i / count
      var t = u * TAU
      var a = Math.random() * TAU
      var b = Math.random() * TAU
      var r = 0.13 + Math.random() * 0.035

      var x = (Math.sin(t) + 2 * Math.sin(2 * t)) * 0.36
      var y = (Math.cos(t) - 2 * Math.cos(2 * t)) * 0.36
      var z = -Math.sin(3 * t) * 0.48

      x += r * Math.cos(a)
      y += r * Math.sin(a)
      z += r * Math.sin(b)

      return { x: x, y: y, z: z }
    }

    function buildParticles() {
      for (var i = 0; i < count; i++) {
        var p = getTrefoil(i)
        particles.push({
          x: p.x,
          y: p.y,
          z: p.z,
          size: 0.65 + Math.random() * 1.25,
          phase: Math.random() * TAU,
          tone: Math.random()
        })
      }

      for (var j = 0; j < 260; j++) {
        stars.push({
          x: Math.random(),
          y: Math.random(),
          r: Math.random() * 1.1,
          phase: Math.random() * TAU,
          speed: 0.7 + Math.random() * 1.1
        })
      }
    }

    function resize() {
      W = window.innerWidth
      H = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1)

      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      var isMobile = W < 760
      centerX = isMobile ? W * 0.5 : W * 0.67
      centerY = isMobile ? H * 0.56 : H * 0.48

      scale = isMobile
        ? Math.min(W * 0.32, H * 0.22)
        : Math.min(W * 0.19, H * 0.32)

      if (!started) draw()
    }

    function draw() {
      if (!W || !H) return

      var light = theme === "light"

      ctx.clearRect(0, 0, W, H)

      for (var si = 0; si < stars.length; si++) {
        var s = stars[si]
        var salpha = light
          ? 0.2 + Math.sin(time * s.speed + s.phase) * 0.12
          : 0.26 + Math.sin(time * s.speed + s.phase) * 0.18
        var starInk = light ? "70,70,70" : "225,225,225"
        ctx.fillStyle =
          "rgba(" + starInk + "," + Math.max(0.04, salpha) + ")"
        ctx.beginPath()
        ctx.arc(s.x * W, s.y * H, s.r, 0, TAU)
        ctx.fill()
      }

      var angleY = autoAngle + rotationY
      var angleX = rotationX + 0.18

      var cosY = Math.cos(angleY)
      var sinY = Math.sin(angleY)
      var cosX = Math.cos(angleX)
      var sinX = Math.sin(angleX)

      ctx.globalCompositeOperation = light ? "source-over" : "lighter"

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i]

        var x1 = p.x * cosY - p.z * sinY
        var z1 = p.x * sinY + p.z * cosY

        var y1 = p.y * cosX - z1 * sinX
        var z2 = p.y * sinX + z1 * cosX

        var perspective = 4 / (4 - z2)

        var sx = centerX + x1 * scale * perspective
        var sy = centerY - y1 * scale * perspective

        var depth = Math.max(
          0.15,
          Math.min(1, (z2 + 1.5) / 2.5)
        )

        var brightness =
          0.8 + Math.sin(time * 2 + p.phase) * 0.2
        var alpha = light
          ? (0.18 + depth * 0.72) * brightness
          : (0.25 + depth * 0.75) * brightness
        var radius =
          p.size * perspective * (0.65 + depth * 0.55)

        var gray
        if (light) {
          gray = Math.round(
            (36 + (1 - p.tone) * 120) * (1.08 - depth * 0.42)
          )
        } else {
          gray = Math.round(
            (150 + p.tone * 105) * (0.45 + depth * 0.55)
          )
        }

        if (!light && depth > 0.55 && p.size > 1.35) {
          ctx.fillStyle =
            "rgba(255,255,255," + alpha * 0.1 + ")"
          ctx.beginPath()
          ctx.arc(sx, sy, radius * 2.8, 0, TAU)
          ctx.fill()
        }

        ctx.fillStyle =
          "rgba(" + gray + "," + gray + "," + gray + "," + alpha + ")"
        ctx.beginPath()
        ctx.arc(sx, sy, radius, 0, TAU)
        ctx.fill()
      }

      ctx.globalCompositeOperation = "source-over"

      // 把文字覆盖的区域从画布上擦除，粒子不会从文字下面透出来
      if (textPaths.normal || textPaths.fixed) {
        ctx.save()
        ctx.globalCompositeOperation = "destination-out"
        ctx.fillStyle = "#000"

        if (textPaths.normal) {
          ctx.save()
          ctx.translate(
            -(window.scrollX || window.pageXOffset || 0),
            -(window.scrollY || window.pageYOffset || 0)
          )
          ctx.fill(textPaths.normal)
          ctx.restore()
        }

        if (textPaths.fixed) {
          ctx.fill(textPaths.fixed)
        }

        ctx.restore()
      }
    }

    function tick(now) {
      rafId = requestAnimationFrame(tick)

      if (!lastTs) lastTs = now
      var dt = Math.min((now - lastTs) / 1000, 0.05)
      lastTs = now

      time += dt

      if (rotating) {
        autoAngle += dt * 0.28
      }

      var ease = 1 - Math.exp(-dt * 2.5)
      rotationX += (pointerY * 0.5 - rotationX) * ease
      rotationY += (pointerX * 0.8 - rotationY) * ease

      draw()
    }

    function startLoop() {
      if (rafId) return
      lastTs = 0
      rafId = requestAnimationFrame(tick)
    }

    function stopLoop() {
      if (!rafId) return
      cancelAnimationFrame(rafId)
      rafId = 0
    }

    function onVisibilityChange() {
      if (document.hidden) stopLoop()
      else if (started) startLoop()
    }

    function onResize() {
      resize()
      scheduleTextMask()
    }

    function onPointerMove(event) {
      if (!started) return
      pointerX = (event.clientX / W - 0.5) * 2
      pointerY = (event.clientY / H - 0.5) * 2
    }

    function onMouseLeave() {
      pointerX = 0
      pointerY = 0
    }

    function onThemeChange(event) {
      if (event && event.detail && event.detail.theme) {
        theme = event.detail.theme === "dark" ? "dark" : "light"
      } else {
        theme =
          document.documentElement.getAttribute("saved-theme") === "dark"
            ? "dark"
            : "light"
      }
      draw()
    }

    function buildTextMasks() {
      if (typeof Path2D === "undefined") return

      var normal = new Path2D()
      var fixed = new Path2D()
      var hasNormal = false
      var hasFixed = false
      var scrollX = window.scrollX || window.pageXOffset || 0
      var scrollY = window.scrollY || window.pageYOffset || 0

      var walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        null
      )
      var node

      while ((node = walker.nextNode())) {
        var text = node.nodeValue
        if (!text || !text.trim()) continue

        var parent = node.parentElement
        if (!parent) continue
        if (
          parent.closest(
            "script,style,noscript,svg,canvas,.trefoil-toggle,route-announcer,.el-pre,figure[data-rehype-pretty-code-figure],.math.math-block,.el-table,.el-blockquote"
          )
        ) {
          continue
        }

        var style = window.getComputedStyle(parent)
        if (style.display === "none" || style.visibility === "hidden") continue

        var range = document.createRange()
        range.selectNodeContents(node)
        var rects = range.getClientRects()
        if (!rects.length) continue

        var sidebar = parent.closest(".sidebar")
        var isFixed = false
        if (sidebar) {
          var pos = window.getComputedStyle(sidebar).position
          isFixed = pos === "sticky" || pos === "fixed"
        }

        var fontSize = parseFloat(style.fontSize) || 16

        for (var i = 0; i < rects.length; i++) {
          var r = rects[i]
          if (r.width <= 0 || r.height <= 0) continue

          // 只遮文字本身的高度，不遮整行行距，减少条带状
          var h = Math.min(r.height, fontSize * 1.12)
          var top = r.top + (r.height - h) / 2

          if (isFixed) {
            fixed.rect(r.left, top, r.width, h)
            hasFixed = true
          } else {
            normal.rect(r.left + scrollX, top + scrollY, r.width, h)
            hasNormal = true
          }
        }
      }

      textPaths.normal = hasNormal ? normal : null
      textPaths.fixed = hasFixed ? fixed : null
    }

    function scheduleTextMask() {
      if (destroyed || textMaskRaf) return
      textMaskRaf = requestAnimationFrame(function () {
        textMaskRaf = 0
        if (destroyed) return
        buildTextMasks()
        if (!started) draw()
      })
    }

    function laterTextMask() {
      if (destroyed) return
      window.clearTimeout(textMaskTimer)
      textMaskTimer = window.setTimeout(scheduleTextMask, 80)
    }

    function onAnyScroll(event) {
      if (
        event.target === document ||
        event.target === document.documentElement ||
        event.target === window
      ) {
        return
      }
      scheduleTextMask()
    }

    function onAnyClick() {
      laterTextMask()
    }

    function onRender() {
      scheduleTextMask()
    }

    function destroy() {
      destroyed = true
      if (textMaskRaf) {
        cancelAnimationFrame(textMaskRaf)
        textMaskRaf = 0
      }
      window.clearTimeout(textMaskTimer)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("pointermove", onPointerMove)
      document.documentElement.removeEventListener(
        "mouseleave",
        onMouseLeave
      )
      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      )
      document.removeEventListener("themechange", onThemeChange)
      window.removeEventListener("scroll", onAnyScroll, true)
      document.removeEventListener("click", onAnyClick, true)
      document.removeEventListener("render", onRender)

      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas)
      }
    }

    buildParticles()
    resize()
    scheduleTextMask()

    window.addEventListener("resize", onResize)
    window.addEventListener("pointermove", onPointerMove, {
      passive: true
    })
    document.documentElement.addEventListener(
      "mouseleave",
      onMouseLeave
    )
    document.addEventListener(
      "visibilitychange",
      onVisibilityChange
    )
    document.addEventListener("themechange", onThemeChange)
    window.addEventListener("scroll", onAnyScroll, true)
    document.addEventListener("click", onAnyClick, true)
    document.addEventListener("render", onRender)

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (!destroyed) scheduleTextMask()
      })
    }

    instance = {
      canvas: canvas,
      refreshMasks: scheduleTextMask,
      destroy: destroy
    }

    if (started) startLoop()
    else draw()
  }

  function setup() {
    var anchor = document.querySelector(".trefoil-bg-anchor")

    if (!anchor) {
      stopInstance()
      removeToggle()
      return
    }

    ensureToggle()

    if (instance) {
      if (!instance.canvas.isConnected) {
        document.body.insertBefore(
          instance.canvas,
          document.body.firstChild
        )
      }
      if (instance.refreshMasks) instance.refreshMasks()
      return
    }

    if (readEnabled()) startInstance()
  }

  document.addEventListener("nav", setup)
}

export function TrefoilBackground() {
  const Component = () => {
    return h("div", {
      class: "trefoil-bg-anchor",
      "aria-hidden": "true"
    })
  }

  Component.afterDOMLoaded = "(" + mountTrefoilClient.toString() + ")();"
  return Component
}
