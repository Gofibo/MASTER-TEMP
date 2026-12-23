const ID = 'membership';

SAB.feature(ID, {
  slots: {
    'home.shortcut': () => SAB.shared.member ? null : { icon: 'member', label: 'Đăng ký', action: 'membership:open', order: 50 }
  },
  open: {
    membership() {
      SAB.shared.member = null;
      SAB.shared.oaFollowed = false;
      SAB.root('home');
      SAB.needMember('core:account', undefined, { invite: true, goAccountOnRegister: true });
    }
  },
  actions: {
    open() {
      SAB.needMember('core:account', undefined, { invite: true, goAccountOnRegister: true });
    }
  }
});
