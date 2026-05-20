/**
 * 抖阴 - 落地页交互脚本
 * Handles download buttons and page interactions
 */

var Page = {
    // iOS download - triggers modal or App Store link
    doModalDownload: function() {
        // In production, replace with actual App Store URL
        this._triggerDownload('ios', 'https://apps.apple.com/');
    },

    // Android download - triggers APK download or Play Store
    doAndroidDownload: function() {
        // In production, replace with actual APK download URL
        this._triggerDownload('android', 'https://play.google.com/');
    },

    // Desktop download handlers
    download: function(platform) {
        var urls = {
            'mac': '#',    // Replace with actual MacOS download URL
            'win': '#'     // Replace with actual Windows download URL
        };
        this._triggerDownload(platform, urls[platform] || '#');
    },

    // Internal download trigger
    _triggerDownload: function(platform, url) {
        if (url && url !== '#') {
            window.open(url, '_blank');
        } else {
            // Fallback: show alert or toast
            this._showToast('下载链接正在准备中，请稍后再试');
        }
    },

    // Simple toast message
    _showToast: function(msg) {
        // Remove existing toast if any
        var old = document.querySelector('.toast-message');
        if (old) old.remove();

        var toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.textContent = msg;
        toast.style.cssText = [
            'position: fixed',
            'bottom: 1rem',
            'left: 50%',
            'transform: translateX(-50%)',
            'background: rgba(0,0,0,0.85)',
            'color: #fff',
            'padding: 0.12rem 0.3rem',
            'border-radius: 0.5rem',
            'font-size: 0.13rem',
            'z-index: 9999',
            'backdrop-filter: blur(4px)',
            'border: 1px solid rgba(255,255,255,0.1)',
            'animation: fadeInUp 0.3s ease-out',
            'text-align: center',
            'max-width: 70%',
            'line-height: 1.4'
        ].join(';');

        document.body.appendChild(toast);

        // Auto remove after 2.5s
        setTimeout(function() {
            toast.style.transition = 'opacity 0.3s';
            toast.style.opacity = '0';
            setTimeout(function() { toast.remove(); }, 300);
        }, 2500);
    }
};

// --- Smooth scroll animation for any anchor links ---
document.addEventListener('DOMContentLoaded', function() {
    // Add click animation to download buttons
    var btns = document.querySelectorAll('.download-btn, .ai-btn');
    for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function(e) {
            this.style.transform = 'scale(0.97)';
            setTimeout(function(el) {
                return function() { el.style.transform = ''; };
            }(this), 150);
        });
    }

    // Tag pill click handler
    var tags = document.querySelectorAll('.tag-pill');
    for (var j = 0; j < tags.length; j++) {
        tags[j].addEventListener('click', function() {
            Page._showToast('🎉 ' + this.textContent.trim() + ' 内容即将上线');
        });
    }
});

// Console greeting (for dev)
console.log('%c🔥 抖阴 Landing Page v2.0', 'font-size:24px; font-weight:bold; color:#ff034f;');
