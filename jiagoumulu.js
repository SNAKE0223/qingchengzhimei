// 获取所有导航卡片和内容元素
        const navCards = document.querySelectorAll('.navjiagou-card');
        const mainImage = document.getElementById('main-image');
        const imageCaption = document.getElementById('image-caption');

        // 为每个导航卡片添加点击事件
        navCards.forEach(card => {
            card.addEventListener('click', () => {
                // 移除所有卡片的active类
                navCards.forEach(c => c.classList.remove('active'));
                // 为当前点击的卡片添加active类
                card.classList.add('active');
                
                // 获取卡片对应的图片和描述信息
                const imgSrc = card.getAttribute('data-img');
                const caption = card.getAttribute('data-caption');
                
                // 更新内容区域（重启动画）
                mainImage.classList.remove('fade-in');
                void mainImage.offsetWidth; // 触发重绘
                mainImage.classList.add('fade-in');
                
                // 更新图片（替换为实际img标签时取消注释下面一行，注释上面一行）
                //mainImage.textContent = imgSrc;
                mainImage.innerHTML = `<img src="${imgSrc}" alt="${imgSrc}" style="width:100%;height:100%;object-fit:cover;">`;
                
                // 更新描述
                imageCaption.textContent = caption;
            });
        });
     