window.__ModuleLoader__.load({
  id: '@dsh-local/view-90237636-8862-4e80-ad46-889798d0e408',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const PACKAGE_NAME = '@dsh-local/view-90237636-8862-4e80-ad46-889798d0e408';
    const TAB_KIND = PACKAGE_NAME;
    const LOCALE_NS = 'dsh-todo-90237636-8862-4e80-ad46-889798d0e408';
    const STORAGE_KEY = 'dsh.todo.90237636-8862-4e80-ad46-889798d0e408.v1';
    const OPEN_RETRY_DELAY_MS = 50;
    const OPEN_MAX_RETRIES = 12;

    const en = {
      title: 'My to-dos',
      panelLabel: 'My to-do list',
      placeholder: 'Add a to-do…',
      inputLabel: 'New to-do',
      add: 'Add',
      emptyTitle: 'Your list is empty',
      emptyHint: 'Write down the first thing you want to get done. It will be saved on this device.',
      emptySummary: 'No to-dos',
      pending: 'Pending',
      allDone: 'All done',
      localOnly: 'Saved on this device only',
      storageError: 'Changes could not be saved on this device and will last for this page only.',
      guideDescription: 'Jot down to-dos, then check them off as you go.',
    };

    const zh = {
      title: '我的待办',
      panelLabel: '我的待办清单',
      placeholder: '添加一项待办…',
      inputLabel: '新的待办事项',
      add: '添加',
      emptyTitle: '清单还是空的',
      emptyHint: '写下第一件想完成的事，它会保存在这台设备上。',
      emptySummary: '暂无待办',
      pending: '待完成',
      allDone: '全部完成',
      localOnly: '仅保存在本机',
      storageError: '无法保存到本机，更改只在当前页面有效。',
      guideDescription: '记下待办事项，完成后逐项勾选。',
    };

    const CSS = `
.dsh-todo, .dsh-todo * { box-sizing: border-box; }
.dsh-todo {
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  padding: 20px 16px 16px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  font-family: inherit;
  font-size: 13px;
  line-height: 1.5;
  scrollbar-color: var(--dsw-alias-border-l2) transparent;
}
.dsh-todo-header { display: flex; flex-direction: column; gap: 4px; }
.dsh-todo-heading-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.dsh-todo-title {
  margin: 0;
  font-size: 18px;
  line-height: 1.35;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--dsw-alias-label-primary);
}
.dsh-todo-summary {
  flex: 0 0 auto;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  line-height: 1.5;
  font-weight: 500;
  white-space: nowrap;
  color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-todo-form { display: flex; flex-wrap: wrap; gap: 8px; }
.dsh-todo-input {
  flex: 1 1 150px;
  min-width: 0;
  height: 36px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  outline: none;
}
.dsh-todo-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 1; }
.dsh-todo-input:hover { border-color: var(--dsw-alias-label-secondary); }
.dsh-todo-input:focus-visible {
  border-color: var(--dsw-alias-brand-primary);
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -1px;
}
.dsh-todo-add {
  flex: 0 0 auto;
  height: 36px;
  margin: 0;
  padding: 0 14px;
  border: 1px solid var(--dsw-alias-brand-primary);
  border-radius: 10px;
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-bg-base);
  font: inherit;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: opacity 0.15s ease;
}
.dsh-todo-add:hover:not(:disabled) { opacity: 0.86; }
.dsh-todo-add:active:not(:disabled) { opacity: 0.74; }
.dsh-todo-add:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dsh-todo-add:disabled { opacity: 0.42; cursor: default; }
.dsh-todo-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dsh-todo-item {
  display: flex;
  align-items: flex-start;
  margin: 0;
  padding: 9px 10px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  transition: background 0.15s ease, border-color 0.15s ease;
}
.dsh-todo-item:hover {
  border-color: var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-todo-label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  flex: 1;
  min-width: 0;
  margin: 0;
  cursor: pointer;
}
.dsh-todo-checkbox {
  position: relative;
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  margin: 2px 0 0;
  padding: 0;
  border: 1.5px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-bg-base);
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.dsh-todo-checkbox:hover { border-color: var(--dsw-alias-brand-primary); }
.dsh-todo-checkbox:checked {
  border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-brand-primary);
}
.dsh-todo-checkbox:checked::after {
  content: "";
  position: absolute;
  left: 5px;
  top: 1.5px;
  width: 5px;
  height: 9px;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.dsh-todo-checkbox:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dsh-todo-text {
  min-width: 0;
  overflow-wrap: anywhere;
  word-break: break-word;
  line-height: 1.55;
  color: var(--dsw-alias-label-primary);
  transition: color 0.15s ease;
}
.dsh-todo-item[data-completed="true"] .dsh-todo-text {
  color: var(--dsw-alias-label-secondary);
  text-decoration: line-through;
  text-decoration-thickness: 1px;
}
.dsh-todo-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 28px 10px 20px;
  text-align: center;
}
.dsh-todo-empty-icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: 6px;
  border-radius: 16px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
}
.dsh-todo-empty-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.dsh-todo-empty-hint {
  max-width: 260px;
  margin: 0;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--dsw-alias-label-secondary);
}
.dsh-todo-footer {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 4px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  line-height: 1.5;
}
.dsh-todo-note {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
}
.dsh-todo-note::before {
  content: "";
  flex: 0 0 auto;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
}
.dsh-todo-error {
  margin: 0;
  color: var(--dsw-alias-state-error-primary);
}
@media (prefers-reduced-motion: reduce) {
  .dsh-todo-item, .dsh-todo-add, .dsh-todo-checkbox, .dsh-todo-text { transition: none; }
}
`;

    function createItemId() {
      const cryptoApi = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
      if (cryptoApi && typeof cryptoApi.randomUUID === 'function') return cryptoApi.randomUUID();
      return `todo-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    }

    function readItems() {
      if (typeof localStorage === 'undefined') return [];
      let raw;
      try {
        raw = localStorage.getItem(STORAGE_KEY);
      } catch (_storageUnavailable) {
        return [];
      }
      if (raw === null) return [];
      try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        const seen = new Set();
        const items = [];
        for (const value of parsed) {
          if (value === null || typeof value !== 'object') continue;
          const text = typeof value.text === 'string' ? value.text.trim() : '';
          if (text === '') continue;
          let id = typeof value.id === 'string' && value.id !== '' ? value.id : createItemId();
          while (seen.has(id)) id = createItemId();
          seen.add(id);
          items.push({
            id,
            text,
            completed: value.completed === true,
            createdAt: typeof value.createdAt === 'string' ? value.createdAt : new Date().toISOString(),
          });
        }
        return items;
      } catch (_invalidStorage) {
        return [];
      }
    }

    function createTodoStore() {
      let items = readItems();
      const listeners = new Set();

      function publish() {
        for (const listener of [...listeners]) listener();
      }

      function write(next) {
        items = next;
        publish();
        if (typeof localStorage === 'undefined') return false;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
          return true;
        } catch (_storageUnavailable) {
          return false;
        }
      }

      return {
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        getSnapshot() {
          return items;
        },
        addItem(rawText) {
          const text = typeof rawText === 'string' ? rawText.trim() : '';
          if (text === '') return true;
          const item = {
            id: createItemId(),
            text,
            completed: false,
            createdAt: new Date().toISOString(),
          };
          return write([item, ...items]);
        },
        toggleItem(id) {
          let found = false;
          const next = items.map((item) => {
            if (item.id !== id) return item;
            found = true;
            return { ...item, completed: !item.completed };
          });
          if (!found) return true;
          return write(next);
        },
      };
    }

    function TodoGlyph({ size = 20, className }) {
      return h(
        'svg',
        {
          xmlns: 'http://www.w3.org/2000/svg',
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          'aria-hidden': 'true',
          focusable: 'false',
          className,
          style: { display: 'block', flex: '0 0 auto' },
        },
        h('rect', {
          x: '4', y: '4', width: '16', height: '17.5', rx: '3.6',
          stroke: 'currentColor', strokeWidth: '1.7',
        }),
        h('rect', { x: '8.5', y: '2.3', width: '7', height: '3.5', rx: '1.4', fill: 'currentColor' }),
        h('path', {
          d: 'M7.8 10.5l1.5 1.5 2.8-3',
          stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M14 10.6h2.3',
          stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round',
        }),
        h('path', {
          d: 'M7.8 15.8l1.5 1.5 2.8-3',
          stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M14 16h2.3',
          stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round',
        }),
      );
    }

    function TodoTitle({ t }) {
      return h(
        'span',
        { style: { display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 } },
        h(TodoGlyph, { size: 16 }),
        h('span', { style: { whiteSpace: 'nowrap' } }, t('title')),
      );
    }

    function apply(ctx) {
      const store = createTodoStore();

      function TodoBody({ t }) {
        const items = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
        const [draft, setDraft] = React.useState('');
        const [saveFailed, setSaveFailed] = React.useState(false);
        const inputRef = React.useRef(null);
        const pending = React.useMemo(
          () => items.reduce((count, item) => count + (item.completed ? 0 : 1), 0),
          [items],
        );
        const canAdd = draft.trim() !== '';
        const summary = items.length === 0
          ? t('emptySummary')
          : pending === 0 ? t('allDone') : `${t('pending')} ${pending}`;

        function submit(event) {
          event.preventDefault();
          if (!canAdd) {
            if (inputRef.current) inputRef.current.focus();
            return;
          }
          const saved = store.addItem(draft);
          setSaveFailed(!saved);
          setDraft('');
          if (inputRef.current) inputRef.current.focus();
        }

        function toggle(id) {
          const saved = store.toggleItem(id);
          setSaveFailed(!saved);
        }

        return h(
          React.Fragment,
          null,
          h('style', null, CSS),
          h(
            'section',
            { className: 'dsh-todo', 'aria-label': t('panelLabel') },
            h(
              'header',
              { className: 'dsh-todo-header' },
              h(
                'div',
                { className: 'dsh-todo-heading-row' },
                h('h2', { className: 'dsh-todo-title' }, t('title')),
                h('span', { className: 'dsh-todo-summary', 'aria-live': 'polite' }, summary),
              ),
            ),
            h(
              'form',
              { className: 'dsh-todo-form', onSubmit: submit },
              h('input', {
                ref: inputRef,
                className: 'dsh-todo-input',
                type: 'text',
                value: draft,
                placeholder: t('placeholder'),
                'aria-label': t('inputLabel'),
                autoComplete: 'off',
                spellCheck: false,
                onChange: event => setDraft(event.target.value),
              }),
              h('button', { className: 'dsh-todo-add', type: 'submit', disabled: !canAdd }, t('add')),
            ),
            items.length === 0
              ? h(
                  'div',
                  { className: 'dsh-todo-empty' },
                  h('span', { className: 'dsh-todo-empty-icon' }, h(TodoGlyph, { size: 30 })),
                  h('p', { className: 'dsh-todo-empty-title' }, t('emptyTitle')),
                  h('p', { className: 'dsh-todo-empty-hint' }, t('emptyHint')),
                )
              : h(
                  'ul',
                  { className: 'dsh-todo-list' },
                  items.map(item =>
                    h(
                      'li',
                      {
                        key: item.id,
                        className: 'dsh-todo-item',
                        'data-completed': item.completed ? 'true' : 'false',
                      },
                      h(
                        'label',
                        { className: 'dsh-todo-label' },
                        h('input', {
                          className: 'dsh-todo-checkbox',
                          type: 'checkbox',
                          checked: item.completed,
                          onChange: () => toggle(item.id),
                        }),
                        h('span', { className: 'dsh-todo-text' }, item.text),
                      ),
                    ),
                  ),
                ),
            h(
              'footer',
              { className: 'dsh-todo-footer' },
              saveFailed
                ? h('p', { className: 'dsh-todo-error', role: 'alert' }, t('storageError'))
                : h('p', { className: 'dsh-todo-note' }, t('localOnly')),
            ),
          ),
        );
      }

      ctx.effect(() => {
        const disposers = [];
        let disposed = false;
        let timer;
        let attempts = 0;
        let targetSession;
        let unsubscribeMounted;

        function registerDisposer(disposer) {
          if (typeof disposer === 'function') disposers.push(disposer);
        }

        function cancelAutoOpen() {
          if (timer !== undefined) {
            clearTimeout(timer);
            timer = undefined;
          }
          targetSession = undefined;
          attempts = 0;
        }

        function hasOurTab(sessionId) {
          return ctx.sidebarRight.openTabs.getSnapshot().some(
            tab => tab.sessionId === sessionId && tab.kind === TAB_KIND,
          );
        }

        function scheduleAutoOpen(sessionId) {
          cancelAutoOpen();
          if (disposed || sessionId === undefined) return;
          targetSession = sessionId;

          function tryOpen() {
            timer = undefined;
            if (disposed || ctx.sidebarRight.mounted.getSnapshot() !== targetSession) return;
            if (hasOurTab(targetSession)) return;
            try {
              ctx.sidebarRight.openTab(TAB_KIND);
            } catch (error) {
              const surfaceNotReady = error !== null && typeof error === 'object'
                && typeof error.message === 'string'
                && error.message.includes('no session surface is mounted');
              if (surfaceNotReady && !disposed && attempts < OPEN_MAX_RETRIES) {
                attempts += 1;
                timer = setTimeout(tryOpen, OPEN_RETRY_DELAY_MS);
                return;
              }
              console.error('My to-dos: failed to open the sidebar tab', error);
            }
          }

          timer = setTimeout(tryOpen, 0);
        }

        try {
          registerDisposer(ctx.locale.register(LOCALE_NS, { zh, en }));
          const t = ctx.locale.bind(LOCALE_NS);

          registerDisposer(ctx.sidebarRightTabs.register({
            id: PACKAGE_NAME,
            kind: TAB_KIND,
            priority: 'extension',
            title: () => t('title'),
            guide: [{
              id: 'open',
              order: 45,
              title: () => t('title'),
              description: () => t('guideDescription'),
              icon: TodoGlyph,
            }],
          }));

          registerDisposer(ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
            name: 'sidebar.right.pane.tab',
            key: TAB_KIND,
            locale: LOCALE_NS,
          }, TodoBody)));

          registerDisposer(ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
            name: 'sidebar.right.pane.tab.title',
            key: TAB_KIND,
            locale: LOCALE_NS,
          }, TodoTitle)));

          unsubscribeMounted = ctx.sidebarRight.mounted.subscribe(() => {
            scheduleAutoOpen(ctx.sidebarRight.mounted.getSnapshot());
          });
          scheduleAutoOpen(ctx.sidebarRight.mounted.getSnapshot());
        } catch (error) {
          disposed = true;
          cancelAutoOpen();
          for (let index = disposers.length - 1; index >= 0; index -= 1) {
            try { disposers[index](); } catch (_disposeError) { /* Preserve the install failure. */ }
          }
          throw error;
        }

        return () => {
          disposed = true;
          if (typeof unsubscribeMounted === 'function') {
            const unsubscribe = unsubscribeMounted;
            unsubscribeMounted = undefined;
            try { unsubscribe(); } catch (error) { console.error('My to-dos: failed to stop auto-open', error); }
          }
          cancelAutoOpen();

          let tabs = [];
          try {
            tabs = ctx.sidebarRight.openTabs.getSnapshot();
          } catch (error) {
            console.error('My to-dos: failed to read open tabs during cleanup', error);
          }
          for (const tab of tabs) {
            if (tab.kind !== TAB_KIND) continue;
            try {
              ctx.sidebarRight.closeIn(tab.sessionId, tab.tabId);
            } catch (error) {
              console.error('My to-dos: failed to close a sidebar tab during cleanup', error);
            }
          }

          for (let index = disposers.length - 1; index >= 0; index -= 1) {
            try { disposers[index](); } catch (error) {
              console.error('My to-dos: failed to dispose a registration', error);
            }
          }
          disposers.length = 0;
        };
      }, 'my-todo: registrations, auto-open, and teardown');
    }

    return { inject: ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs'], apply };
  },
});
