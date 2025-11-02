// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 内容区域切换功能
    const navItems = document.querySelectorAll('.nav-item');
    const contentSections = document.querySelectorAll('.content-section');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            const targetSection = this.getAttribute('data-section');

            // 移除所有导航项的 active 状态
            navItems.forEach(nav => nav.classList.remove('active'));

            // 添加当前导航项的 active 状态
            this.classList.add('active');

            // 隐藏所有内容区域
            contentSections.forEach(section => {
                section.classList.remove('active');
            });

            // 显示目标内容区域
            const targetContent = document.querySelector(`[data-section-id="${targetSection}"]`);
            if (targetContent) {
                targetContent.classList.add('active');

                // 平滑滚动到页面顶部
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }

            // 关闭移动端菜单
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (mobileMenu) {
                    mobileMenu.classList.remove('active');
                }
            }
        });
    });

    // 移动端菜单切换
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
        
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // 表格横向滚动提示
    const tableContainer = document.querySelector('.table-container');
    if (tableContainer) {
        // 添加滚动提示
        const scrollHint = document.createElement('div');
        scrollHint.className = 'scroll-hint';
        scrollHint.innerHTML = '← 左右滑动查看更多 →';
        scrollHint.style.cssText = `
            text-align: center;
            color: #6b7280;
            font-size: 14px;
            padding: 10px;
            background: #f8fafc;
            border-top: 1px solid #e5e7eb;
            display: none;
        `;
        
        // 检测是否需要滚动
        function checkScrollNeeded() {
            if (tableContainer.scrollWidth > tableContainer.clientWidth) {
                scrollHint.style.display = 'block';
            } else {
                scrollHint.style.display = 'none';
            }
        }
        
        checkScrollNeeded();
        window.addEventListener('resize', checkScrollNeeded);
        
        // 滚动时隐藏提示
        tableContainer.addEventListener('scroll', function() {
            scrollHint.style.display = 'none';
        });
        
        tableContainer.appendChild(scrollHint);
    }
    
    // 卡片悬停效果增强
    const guideCards = document.querySelectorAll('.guide-card');
    guideCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // FAQ 展开/收起功能
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('h3');
        const answer = item.querySelector('p, ul');
        
        if (question && answer) {
            // 添加点击事件
            question.style.cursor = 'pointer';
            question.style.userSelect = 'none';
            
            // 添加展开/收起图标
            const icon = document.createElement('span');
            icon.innerHTML = '▼';
            icon.style.cssText = `
                float: right;
                transition: transform 0.3s ease;
                color: #6b7280;
            `;
            question.appendChild(icon);
            
            // 初始状态：收起
            answer.style.maxHeight = '0';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.3s ease';
            
            question.addEventListener('click', function() {
                const isExpanded = answer.style.maxHeight !== '0px';
                
                if (isExpanded) {
                    answer.style.maxHeight = '0';
                    icon.style.transform = 'rotate(0deg)';
                } else {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    icon.style.transform = 'rotate(180deg)';
                }
            });
        }
    });
    
    // 滚动时导航栏阴影效果
    const navbar = document.querySelector('.main-nav');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
            } else {
                navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
        });
    }
    
    // 按钮点击波纹效果
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-view-price, .btn-login, .btn-register');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // 添加波纹动画CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            padding: 20px;
            z-index: 1000;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
        
        @media (max-width: 768px) {
            .nav-menu {
                display: none;
            }
            
            .nav-menu.active {
                display: flex;
            }
        }
    `;
    document.head.appendChild(style);
    
    // 懒加载图片（如果有的话）
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // 返回顶部按钮
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #2563eb;
        color: white;
        border: none;
        font-size: 20px;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(37, 99, 235, 0.3);
        transition: all 0.3s ease;
        z-index: 1000;
        display: none;
    `;
    
    document.body.appendChild(backToTop);
    
    // 显示/隐藏返回顶部按钮
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });
    
    // 返回顶部功能
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 悬停效果
    backToTop.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.background = '#1d4ed8';
    });
    
    backToTop.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.background = '#2563eb';
    });
    
    // 页面加载动画
    const cards = document.querySelectorAll('.guide-card, .rate-limit-card, .faq-item');
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });
    
    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        // ESC键关闭移动端菜单
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
        
        // 空格键或回车键激活焦点元素
        if ((e.key === ' ' || e.key === 'Enter') && document.activeElement.tagName === 'A') {
            e.preventDefault();
            document.activeElement.click();
        }
    });
    
    // 表单验证（如果有表单的话）
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // 这里可以添加表单验证逻辑
            console.log('表单提交');
        });
    });
    
    // 复制链接功能
    const copyButtons = document.querySelectorAll('[data-copy]');
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const text = this.dataset.copy;
            navigator.clipboard.writeText(text).then(() => {
                // 显示复制成功提示
                const originalText = this.textContent;
                this.textContent = '已复制!';
                this.style.background = '#059669';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '';
                }, 2000);
            });
        });
    });
    
    // 主题切换功能（如果需要的话）
    const themeToggle = document.querySelector('[data-theme-toggle]');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
        });
        
        // 加载保存的主题
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }
    }

    // 配置指南标签页切换功能
    const guideTabBtns = document.querySelectorAll('.guide-tab-btn');
    const guideTabContents = document.querySelectorAll('.guide-tab-content');

    guideTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-guide-tab');

            // 移除所有激活状态
            guideTabBtns.forEach(b => b.classList.remove('active'));
            guideTabContents.forEach(c => c.classList.remove('active'));

            // 添加当前激活状态
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // 平台标签页切换功能
    const platformTabBtns = document.querySelectorAll('.platform-tab-btn');

    platformTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetPlatform = this.getAttribute('data-platform');
            const parentStep = this.closest('.config-step');

            if (parentStep) {
                // 移除当前步骤内所有平台按钮的激活状态
                const stepPlatformBtns = parentStep.querySelectorAll('.platform-tab-btn');
                const stepPlatformContents = parentStep.querySelectorAll('.platform-content');

                stepPlatformBtns.forEach(b => b.classList.remove('active'));
                stepPlatformContents.forEach(c => c.classList.remove('active'));

                // 添加当前激活状态
                this.classList.add('active');
                const targetContent = parentStep.querySelector(`[data-platform-content="${targetPlatform}"]`);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            }
        });
    });

    // 套餐价格数据
    const pricingData = {
        'gpt-grok-claude': {
            name: 'GPT+Grok 套餐',
            buyLink: 'https://www.houfaka.com/liebiao/D817103BB6C74A54',
            prices: {
                daily: 6.99,
                weekly: 35.99,
                monthly: 59.99,
                quarterly: 159.99,
                yearly: 529.99
            },
            limits: [
                { label: '主站 GPT：', value: '40次/小时' },
                { label: 'Claude 对话：', value: '普号 0.5倍配额' },
                { label: 'Grok：', value: '20次/小时' },
                { label: '高级站点：', value: '✅ 支持' }
            ]
        },
        'full-package': {
            name: '三合一全套餐',
            buyLink: 'https://www.houfaka.com/liebiao/7C22CD66201185A3',
            prices: {
                daily: 8.99,
                weekly: 59.99,
                monthly: 89.99,
                quarterly: 239.99,
                yearly: 799.99
            },
            limits: [
                { label: '主站 GPT：', value: '40次/小时' },
                { label: 'Claude Pro：', value: '0.5倍配额' },
                { label: 'Grok：', value: '20次/小时' },
                { label: '高级站点：', value: '✅ 支持' },
                { label: 'AI 聚合站：', value: '✅ 支持' }
            ]
        },
        'gpt-only': {
            name: 'GPT 专属套餐',
            buyLink: 'https://www.houfaka.com/liebiao/C0BDA814C68959F0',
            prices: {
                daily: 4.99,
                weekly: 19.99,
                monthly: 49.99,
                quarterly: 139.99,
                yearly: 429.99
            },
            limits: [
                { label: '主站 GPT：', value: '40次/小时' },
                { label: 'Claude 对话：', value: '❌ 不支持' },
                { label: 'Grok：', value: '❌ 不支持' }
            ]
        },
        'claude-only': {
            name: 'Claude 专属套餐',
            prices: {
                daily: 7.99,
                weekly: 39.99,
                monthly: 64.99,
                quarterly: 159.99,
                yearly: 599.99
            },
            limits: [
                { label: '主站 GPT：', value: '❌ 不支持' },
                { label: 'Claude Pro：', value: '0.5倍配额' },
                { label: 'Grok：', value: '❌ 不支持' }
            ]
        },
        'claude-code': {
            name: 'Claude Code 套餐',
            prices: {
                daily: 16.99,
                monthly: 159.99
            },
            limits: [
                { label: 'Claude Code：', value: '30$/天' },
                { label: '主站 GPT：', value: '❌ 不支持' },
                { label: 'Claude 对话：', value: '❌ 不支持' }
            ]
        },
        'claude-code-full': {
            name: 'Claude Code 全套餐',
            prices: {
                monthly: 169.99
            },
            limits: [
                { label: 'Claude Code：', value: '30$/天' },
                { label: '主站 GPT：', value: '40次/小时' },
                { label: 'Claude Pro：', value: '0.5倍配额' },
                { label: 'Grok：', value: '20次/小时' },
                { label: '高级站点：', value: '✅ 支持' }
            ]
        },
        'codex': {
            name: 'Codex 套餐',
            buyLink: 'https://h5.m.goofish.com/item?id=990557266375',
            prices: {
                daily: 6.99,
                monthly: 69
            },
            limits: [
                { label: 'Codex：', value: '90$/天' },
                { label: '主站 GPT：', value: '❌ 不支持' },
                { label: 'Claude 对话：', value: '❌ 不支持' },
                { label: '无限制：', value: '✅ 企业级' }
            ]
        }
    };

    // 周期文本映射
    const periodLabels = {
        daily: '/天',
        weekly: '/周',
        monthly: '/月',
        quarterly: '/季',
        yearly: '/年',
        balance: '/月'  // 余额卡
    };
    
    // 周期按钮映射
    const periodButtonLabels = {
        daily: '天卡',
        weekly: '周卡',
        monthly: '月卡',
        quarterly: '季卡',
        yearly: '年卡',
        balance: '余额卡'
    };

    // 套餐和周期切换功能
    const packageTabs = document.querySelectorAll('.package-tab');
    const periodSelector = document.querySelector('.period-selector');
    const packageNameEl = document.getElementById('currentPackageName');
    const priceAmountEl = document.getElementById('currentPrice');
    const periodLabelEl = document.getElementById('currentPeriod');
    const limitsContentEl = document.getElementById('limitsContent');
    const buyNowBtn = document.getElementById('buyNowBtn');
    const currentSkuEl = document.getElementById('currentSku');

    let currentPackage = 'gpt-grok-claude';
    let currentPeriod = 'monthly';

    // 更新周期按钮显示
    function updatePeriodButtons() {
        const data = pricingData[currentPackage];
        const availablePeriods = Object.keys(data.prices);
        
        // 清空并重新创建周期按钮
        periodSelector.innerHTML = '';
        
        availablePeriods.forEach(period => {
            const btn = document.createElement('button');
            btn.className = 'period-btn';
            btn.setAttribute('data-period', period);
            btn.textContent = periodButtonLabels[period];
            
            // 如果当前周期在可用周期中，保持选中状态
            if (period === currentPeriod) {
                btn.classList.add('active');
            } else if (!availablePeriods.includes(currentPeriod)) {
                // 如果当前周期不可用，选择第一个可用周期
                if (period === availablePeriods[0]) {
                    currentPeriod = period;
                    btn.classList.add('active');
                }
            }
            
            // 添加点击事件
            btn.addEventListener('click', function() {
                // 移除所有激活状态
                periodSelector.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
                
                // 添加当前激活状态
                this.classList.add('active');
                
                // 更新当前周期
                currentPeriod = this.getAttribute('data-period');
                
                // 更新价格显示
                updatePricing();
            });
            
            periodSelector.appendChild(btn);
        });
    }

    // 更新价格显示
    function updatePricing() {
        const data = pricingData[currentPackage];
        const price = data.prices[currentPeriod];
        const periodLabel = periodLabels[currentPeriod];
        const periodButtonLabel = periodButtonLabels[currentPeriod];

        // 更新套餐名称
        packageNameEl.textContent = data.name;

        // 更新价格
        priceAmountEl.textContent = price;

        // 更新周期标签
        periodLabelEl.textContent = periodLabel;

        // 更新SKU徽章（天卡/周卡/月卡等）
        if (currentSkuEl && periodButtonLabel) {
            currentSkuEl.textContent = periodButtonLabel;
        }

        // 更新使用限制
        limitsContentEl.innerHTML = data.limits.map(limit => `
            <div class="limit-item">
                <span class="limit-label">${limit.label}</span>
                <span class="limit-value">${limit.value}</span>
            </div>
        `).join('');

        // 更新购买链接
        if (buyNowBtn && data.buyLink) {
            buyNowBtn.href = data.buyLink;
        }
    }

    // 套餐tab切换
    packageTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 移除所有激活状态
            packageTabs.forEach(t => t.classList.remove('active'));

            // 添加当前激活状态
            this.classList.add('active');

            // 更新当前套餐
            currentPackage = this.getAttribute('data-package');

            // 更新周期按钮
            updatePeriodButtons();

            // 更新价格显示
            updatePricing();
        });
    });

    // 初始化周期按钮
    updatePeriodButtons();
    
    // 初始化价格显示和购买链接
    updatePricing();

    // 联系我们弹窗功能
    const contactModalBtn = document.getElementById('contactModalBtn');
    const contactModal = document.getElementById('contactModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const copyWechatBtn = document.getElementById('copyWechatBtn');
    const wechatId = 'SS991472';

    // 显示弹窗
    function showContactModal() {
        if (contactModal) {
            contactModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // 禁止背景滚动
        }
    }

    // 隐藏弹窗
    function hideContactModal() {
        if (contactModal) {
            contactModal.classList.remove('active');
            document.body.style.overflow = ''; // 恢复背景滚动
        }
    }

    // 点击联系我们按钮显示弹窗
    if (contactModalBtn) {
        contactModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showContactModal();
        });
    }

    // 点击关闭按钮隐藏弹窗
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', function(e) {
            e.preventDefault();
            hideContactModal();
        });
    }

    // 点击遮罩层关闭弹窗
    if (contactModal) {
        contactModal.addEventListener('click', function(e) {
            if (e.target === contactModal) {
                hideContactModal();
            }
        });
    }

    // ESC键关闭弹窗
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && contactModal && contactModal.classList.contains('active')) {
            hideContactModal();
        }
    });

    // 复制微信号功能
    if (copyWechatBtn) {
        copyWechatBtn.addEventListener('click', function() {
            navigator.clipboard.writeText(wechatId).then(function() {
                // 显示复制成功提示
                const originalText = copyWechatBtn.querySelector('span').textContent;
                copyWechatBtn.querySelector('span').textContent = '已复制!';
                copyWechatBtn.style.background = '#059669';
                
                setTimeout(function() {
                    copyWechatBtn.querySelector('span').textContent = originalText;
                    copyWechatBtn.style.background = '';
                }, 2000);
            }).catch(function(err) {
                console.error('复制失败:', err);
                // 降级方案：使用传统复制方法
                const textArea = document.createElement('textarea');
                textArea.value = wechatId;
                textArea.style.position = 'fixed';
                textArea.style.opacity = '0';
                document.body.appendChild(textArea);
                textArea.select();
                try {
                    document.execCommand('copy');
                    const originalText = copyWechatBtn.querySelector('span').textContent;
                    copyWechatBtn.querySelector('span').textContent = '已复制!';
                    copyWechatBtn.style.background = '#059669';
                    
                    setTimeout(function() {
                        copyWechatBtn.querySelector('span').textContent = originalText;
                        copyWechatBtn.style.background = '';
                    }, 2000);
                } catch (err) {
                    console.error('复制失败:', err);
                    alert('复制失败，请手动复制：' + wechatId);
                }
                document.body.removeChild(textArea);
            });
        });
    }

    console.log('XYAI VIP 会员体系说明页面已加载完成');
});
