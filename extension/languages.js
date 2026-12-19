// The popup language is independent of Chrome's UI language after the first selection.
const translations = {
  'zh-CN': {
    language: '语言', name: '账号名称', save: '保存', empty: '暂无账号',
    switch: '切换', rename: '重命名', delete: '删除', cancel: '取消',
    replace: '将替换当前登录状态', remove: '删除这条记录？',
    switched: '已切换，正在刷新…', required: '请输入账号名称',
    unsupported: '请在普通网页中打开插件。', changed: '页面已变更，请重新打开插件。',
    restored: '切换失败，已恢复原状态。', rollback: '切换和恢复均失败，请检查登录状态。',
    failed: '操作失败，请重试。', preference: '无法保存语言偏好。'
  },
  ja: {
    language: '言語', name: 'アカウント名', save: '保存', empty: 'アカウントはありません',
    switch: '切り替え', rename: '名前を変更', delete: '削除', cancel: 'キャンセル',
    replace: '現在のログイン状態を置き換えます', remove: 'この記録を削除しますか？',
    switched: '切り替えました。再読み込み中…', required: 'アカウント名を入力してください',
    unsupported: '通常のウェブページで開いてください。', changed: 'ページが変わりました。拡張機能を開き直してください。',
    restored: '切り替えに失敗し、元の状態に戻しました。', rollback: '切り替えと復元に失敗しました。ログイン状態をご確認ください。',
    failed: '操作に失敗しました。もう一度お試しください。', preference: '言語設定を保存できませんでした。'
  },
  en: {
    language: 'Language', name: 'Account name', save: 'Save', empty: 'No accounts yet',
    switch: 'Switch', rename: 'Rename', delete: 'Delete', cancel: 'Cancel',
    replace: 'Replace the current login?', remove: 'Delete this entry?',
    switched: 'Switched. Reloading…', required: 'Enter an account name.',
    unsupported: 'Open the extension on a regular webpage.', changed: 'Page changed. Reopen the extension.',
    restored: 'Switch failed. Previous state restored.', rollback: 'Switch and restore failed. Check your login.',
    failed: 'Something went wrong. Try again.', preference: 'Could not save language preference.'
  }
};
