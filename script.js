// 增强的卡片交互功能
document.addEventListener('DOMContentLoaded', function() {
    const memberCard = document.querySelector('.member-card');
    const cardHint = document.querySelector('.card-hint');
    const skillTags = document.querySelectorAll('.back-skill-tag');
    
    // 点击外部区域关闭翻转卡片
    document.addEventListener('click', function(e) {
        if (memberCard && memberCard.classList.contains('flipped') && !memberCard.contains(e.target)) {
            memberCard.classList.remove('flipped');
        }
    });
    
    // 键盘空格键支持
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space' || e.key === ' ') {
            e.preventDefault();
            if (memberCard) {
                memberCard.classList.toggle('flipped');
            }
        }
    });
    
    // 技能标签点击效果
    skillTags.forEach(tag => {
        tag.addEventListener('click', function(e) {
            e.stopPropagation(); // 防止触发卡片翻转
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // 卡片加载动画
    memberCard.style.opacity = '0';
    memberCard.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        memberCard.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        memberCard.style.opacity = '1';
        memberCard.style.transform = 'translateY(0)';
    }, 100);
    
    // 监听卡片翻转状态变化，控制提示文字显示/隐藏
    if (memberCard && cardHint) {
        // 初始化提示文字为可见
        cardHint.style.opacity = '1';
        
        // 监听卡片翻转事件
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.attributeName === 'class') {
                    if (memberCard.classList.contains('flipped')) {
                        cardHint.style.opacity = '0';
                    } else {
                        cardHint.style.opacity = '1';
                    }
                }
            });
        });
        
        // 配置观察器
        const config = {
            attributes: true,
            attributeFilter: ['class']
        };
        
        // 开始观察
        observer.observe(memberCard, config);
    }
});