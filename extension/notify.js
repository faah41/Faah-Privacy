(() => {
  const on = () => document.documentElement?.dataset.faahNotify === "1";
  const hide = (o = {}) => ({ ...o, body: "Open the chat to read it", icon: undefined, image: undefined, actions: [] });
  const TITLE = "New message";

  if (window.Notification) {
    const Native = window.Notification;
    window.Notification = class extends Native {
      constructor(title, o) { super(on() ? TITLE : title, on() ? hide(o) : o); }
    };
  }
  if (window.ServiceWorkerRegistration) {
    const show = ServiceWorkerRegistration.prototype.showNotification;
    ServiceWorkerRegistration.prototype.showNotification = function (title, o) {
      return show.call(this, on() ? TITLE : title, on() ? hide(o) : o);
    };
  }
})();
