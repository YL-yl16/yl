// 滚动淡入
const revealList = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(item => {
        if(item.isIntersecting){
            item.target.classList.add('show');
        }
    });
}, {
    threshold: 0.12
});
revealList.forEach(el => observer.observe(el));
