(() => {
  const setup = document.querySelector('.setup');
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent;
  const state = {
    os: /win(dows|32|64)/i.test(platform) ? 'windows' : /linux|x11|cros/i.test(platform) ? 'linux' : 'mac',
    method: 'cuisenv'
  };
  const allows = (options, choice) => options === undefined || options
    .split(' ')
    .includes(choice);
  const render = () => {
    setup.querySelectorAll('[data-set]').forEach(button => button.setAttribute('aria-pressed', state[button.dataset.set] === button.value));
    setup.querySelectorAll('[data-os], [data-method]').forEach(variant => {
      variant.hidden = !(allows(variant.dataset.os, state.os) && allows(variant.dataset.method, state.method));
    });
  };
  setup.querySelectorAll('[data-set]').forEach(button => button.addEventListener('click', () => {
    state[button.dataset.set] = button.value;
    render();
  }));
  setup.querySelector('.choices').hidden = false;
  render();
})();
