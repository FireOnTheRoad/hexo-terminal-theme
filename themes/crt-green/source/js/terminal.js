(function() {
  'use strict';

  var Terminal = {
    init: function() {
      this.initHoverGlow();
    },

    initHoverGlow: function() {
      var links = document.querySelectorAll('a');
      links.forEach(function(link) {
        link.addEventListener('mouseenter', function() {
          this.style.textShadow = '0 0 8px rgba(51, 255, 0, 0.5), 0 0 15px rgba(51, 255, 0, 0.2)';
        });
        link.addEventListener('mouseleave', function() {
          this.style.textShadow = '';
        });
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      Terminal.init();
    });
  } else {
    Terminal.init();
  }
})();
