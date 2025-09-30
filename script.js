document.addEventListener('DOMContentLoaded', function() {
    // 获取所有卡片元素
    const cards = document.querySelectorAll('.card');
    
    // 添加点击事件监听
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const url = this.getAttribute('data-url');
            if (url) {
                // 显示加载动画
                showLoader();
                // 延迟跳转，让用户看到加载动画
                setTimeout(() => {
                    window.location.href = url;
                }, 500);
            }
        });
    });
    
    // 创建并添加加载器元素
    function showLoader() {
        let loader = document.querySelector('.loader');
        if (!loader) {
            loader = document.createElement('div');
            loader.classList.add('loader');
            document.body.appendChild(loader);
        }
        loader.style.display = 'block';
    }
    
    // 移动端触摸事件支持
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
    
    // 处理滑动手势
    function handleSwipe() {
        const swipeThreshold = 50;
        
        if (touchEndX < touchStartX - swipeThreshold) {
            // 向左滑动
            console.log('向左滑动');
            // 可以实现页面切换功能
        }
        
        if (touchEndX > touchStartX + swipeThreshold) {
            // 向右滑动
            console.log('向右滑动');
            // 可以实现页面返回功能
        }
    }
    
    // 下拉刷新功能
    let startY = 0;
    let currentY = 0;
    let isRefreshing = false;
    
    // 创建下拉刷新指示器
    const pullRefresh = document.createElement('div');
    pullRefresh.classList.add('pull-to-refresh');
    pullRefresh.textContent = '下拉刷新';
    document.body.appendChild(pullRefresh);
    
    // 添加触摸事件用于下拉刷新
    document.addEventListener('touchstart', function(e) {
        // 只有当页面在顶部时才启用下拉刷新
        if (window.scrollY === 0) {
            startY = e.touches[0].clientY;
        }
    }, { passive: true });
    
    document.addEventListener('touchmove', function(e) {
        if (window.scrollY === 0 && !isRefreshing) {
            currentY = e.touches[0].clientY;
            const diff = currentY - startY;
            
            if (diff > 0) {
                e.preventDefault(); // 防止页面滚动
                const pullDistance = Math.min(diff, 100);
                
                // 显示下拉刷新指示器并设置位置
                pullRefresh.classList.add('active');
                pullRefresh.style.transform = `translateY(${pullDistance - 60}px)`;
                
                // 根据下拉距离改变提示文字
                if (pullDistance > 80) {
                    pullRefresh.textContent = '释放立即刷新';
                } else {
                    pullRefresh.textContent = '下拉刷新';
                }
            }
        }
    }, { passive: false });
    
    document.addEventListener('touchend', function() {
        if (window.scrollY === 0 && !isRefreshing) {
            const diff = currentY - startY;
            
            if (diff > 80) {
                // 执行刷新操作
                isRefreshing = true;
                pullRefresh.textContent = '正在刷新...';
                pullRefresh.style.transform = 'translateY(0)';
                
                // 模拟刷新操作
                setTimeout(() => {
                    pullRefresh.classList.remove('active');
                    isRefreshing = false;
                    pullRefresh.textContent = '下拉刷新';
                }, 1500);
            } else {
                // 恢复原状
                pullRefresh.classList.remove('active');
            }
        }
    }, { passive: true });
    
    // 增强卡片交互效果
    cards.forEach(card => {
        // 添加触摸反馈效果
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        }, { passive: true });
        
        card.addEventListener('touchcancel', function() {
            this.style.transform = 'scale(1)';
        }, { passive: true });
    });
    
    // 处理页面加载错误
    window.addEventListener('error', function(e) {
        console.error('资源加载错误:', e.target.src);
    });
    
    // 处理页面跳转错误
    window.addEventListener('beforeunload', function() {
        // 可以在这里添加清理操作
    });
});