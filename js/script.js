document.addEventListener('DOMContentLoaded', function() {
    // 移动菜单切换
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // 标签页切换
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // 移除所有按钮的active类
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // 移除所有内容的active类
            tabContents.forEach(content => content.classList.remove('active'));
            
            // 添加active类到当前按钮和对应内容
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // 子标签页切换
    const subTabButtons = document.querySelectorAll('.sub-tab-btn');
    const subTabContents = document.querySelectorAll('.sub-tab-content');
    
    subTabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const subTabId = this.getAttribute('data-subtab');
            const parentTab = this.closest('.tab-content');
            
            // 只在当前父标签页内切换
            const currentSubTabButtons = parentTab.querySelectorAll('.sub-tab-btn');
            const currentSubTabContents = parentTab.querySelectorAll('.sub-tab-content');
            
            // 移除所有按钮的active类
            currentSubTabButtons.forEach(btn => btn.classList.remove('active'));
            
            // 移除所有内容的active类
            currentSubTabContents.forEach(content => content.classList.remove('active'));
            
            // 添加active类到当前按钮和对应内容
            this.classList.add('active');
            document.getElementById(subTabId).classList.add('active');
        });
    });
    
    // 手风琴效果
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            
            // 切换当前项的active类
            accordionItem.classList.toggle('active');
            
            // 关闭其他打开的项（可选，取消注释以启用）
            // const activeItems = document.querySelectorAll('.accordion-item.active');
            // activeItems.forEach(item => {
            //     if (item !== accordionItem) {
            //         item.classList.remove('active');
            //     }
            // });
        });
    });
    
    // 滚动动画
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // 平滑滚动到目标元素
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 减去导航栏高度
                    behavior: 'smooth'
                });
                
                // 如果在移动设备上，关闭移动菜单
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });
    
    // 滚动时导航栏效果
    const header = document.querySelector('.main-nav');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // 添加阴影效果
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // 隐藏/显示导航栏（可选，取消注释以启用）
        // if (scrollTop > lastScrollTop && scrollTop > 200) {
        //     // 向下滚动
        //     header.style.transform = 'translateY(-100%)';
        // } else {
        //     // 向上滚动
        //     header.style.transform = 'translateY(0)';
        // }
        
        lastScrollTop = scrollTop;
    });
    
    // 添加CSS类用于滚动动画
    const animatedElements = document.querySelectorAll('.animated');
    
    function checkInView() {
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('in-view');
            }
        });
    }
    
    // 初始检查
    checkInView();
    
    // 滚动时检查
    window.addEventListener('scroll', checkInView);

    // 微信客服：点击拉起微信并复制微信号
    const wechatBtn = document.querySelector('.contact-btn.wechat');
    if (wechatBtn) {
        wechatBtn.addEventListener('click', function(e) {
            const wechatId = this.getAttribute('data-wechat-id') || 'SS991472';
            // 尝试复制微信号
            try {
                navigator.clipboard.writeText(wechatId);
            } catch (err) {
                // 忽略复制失败
            }
            // iOS/桌面端 weixin 协议可能被拦截，这里不阻止默认行为以尝试唤起微信
        });
    }
});

// 复制配置内容到剪贴板
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;
    
    navigator.clipboard.writeText(text).then(function() {
        // 显示复制成功提示
        const btn = document.querySelector('.copy-btn');
        const originalText = btn.textContent;
        btn.textContent = '已复制!';
        btn.style.background = 'rgba(34, 197, 94, 0.2)';
        btn.style.borderColor = 'rgba(34, 197, 94, 0.3)';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = 'rgba(255, 255, 255, 0.1)';
            btn.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        }, 2000);
    }).catch(function(err) {
        console.error('复制失败:', err);
        // 备用方案：选中文本
        const range = document.createRange();
        range.selectNode(element);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
    });
}

// 计费估算器
document.addEventListener('DOMContentLoaded', function() {
    // 基数采用 500,000 Tokens ≈ $1 换算，折算至 1M 约为 $2 基线
    const modelMultiplierEl = document.getElementById('modelMultiplier');
    const completionMultiplierEl = document.getElementById('completionMultiplier');
    const groupMultiplierEl = document.getElementById('groupMultiplier');
    const groupMultiplierValueEl = document.getElementById('groupMultiplierValue');
    const computedPromptPriceMEl = document.getElementById('computedPromptPriceM');
    const computedCompletionPriceMEl = document.getElementById('computedCompletionPriceM');
    const inputTokensEl = document.getElementById('inputTokens');
    const outputTokensEl = document.getElementById('outputTokens');
    const cacheRateEl = document.getElementById('cacheRate');
    const cacheRateValueEl = document.getElementById('cacheRateValue');
    const usdEl = document.getElementById('billingUSD');
    const cnyEl = document.getElementById('billingCNY');
    const breakdownEl = document.getElementById('billingBreakdown');

    if (!modelMultiplierEl || !completionMultiplierEl || !groupMultiplierEl || !inputTokensEl || !outputTokensEl || !cacheRateEl) {
        return;
    }

    function formatMoney(num) {
        return (Math.round(num * 100) / 100).toFixed(2);
    }

    function recalc() {
        const basePriceM = 2; // 每 1M tokens 折算基线 $2（由 500,000 tokens ≈ $1 推导）
        const modelMultiplier = Math.max(0, parseFloat(modelMultiplierEl.value || '1'));
        const completionMultiplier = Math.max(0, parseFloat(completionMultiplierEl.value || '1'));
        const groupMultiplier = Math.max(0.25, Math.min(0.5, parseFloat(groupMultiplierEl.value || '0.5')));
        const inputTokens = Math.max(0, parseInt(inputTokensEl.value || '0', 10));
        const outputTokens = Math.max(0, parseInt(outputTokensEl.value || '0', 10));
        const cacheRate = Math.max(0, Math.min(100, parseInt(cacheRateEl.value || '0', 10)));

        cacheRateValueEl.textContent = cacheRate + '%';
        groupMultiplierValueEl.textContent = groupMultiplier.toFixed(2);

        const promptPriceM = basePriceM * modelMultiplier * groupMultiplier;
        const completionPriceM = basePriceM * modelMultiplier * completionMultiplier * groupMultiplier;
        if (computedPromptPriceMEl) computedPromptPriceMEl.textContent = formatMoney(promptPriceM);
        if (computedCompletionPriceMEl) computedCompletionPriceMEl.textContent = formatMoney(completionPriceM);

        const effectiveInput = inputTokens * (1 - cacheRate / 100);
        // 统一按规则：费用 = 分组 × 模型 × (有效输入 + 输出×补全) / 500000
        const costUSD = groupMultiplier * modelMultiplier * (effectiveInput + outputTokens * completionMultiplier) / 500000;
        const costCNY = costUSD; // 1:1 展示

        usdEl.textContent = '$' + formatMoney(costUSD);
        cnyEl.textContent = '¥' + formatMoney(costCNY);

        breakdownEl.textContent = `有效输入 ${Math.round(effectiveInput)} / 输出 ${outputTokens} · 分组 ${groupMultiplier.toFixed(2)} × 模型 ${modelMultiplier} × (输入 + 输出×补全${completionMultiplier}) / 500000`;
    }

    ['input', 'change'].forEach(evt => {
        modelMultiplierEl.addEventListener(evt, recalc);
        completionMultiplierEl.addEventListener(evt, recalc);
        groupMultiplierEl.addEventListener(evt, recalc);
        inputTokensEl.addEventListener(evt, recalc);
        outputTokensEl.addEventListener(evt, recalc);
        cacheRateEl.addEventListener(evt, recalc);
    });

    recalc();
});