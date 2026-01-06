// 获取DOM元素
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

// 添加点击事件监听
mobileMenuBtn.addEventListener('click', function() {
    // 切换汉堡按钮的激活状态
    this.classList.toggle('active');
    // 切换导航菜单的展开状态
    navLinks.classList.toggle('active');
});
