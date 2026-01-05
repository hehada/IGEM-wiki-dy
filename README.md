# 团队成员介绍卡片 - 单张翻转卡片组件

## 概述
这是一个用于Wiki页面的单张团队成员介绍卡片组件，采用现代化的翻转卡片设计，正面显示姓名和头像，背面显示详细信息。组件支持响应式设计，在不同设备上都能良好展示。

## 文件结构
```
d:\igem\team member card\
├── index.html        # HTML结构文件
├── styles.css        # CSS样式文件
├── script.js         # JavaScript交互文件
└── README.md         # 使用文档
```

## 组件特点
- 🎨 现代化的翻转卡片设计
- 📱 完全响应式，适配不同屏幕尺寸
- 🔄 平滑的翻转动画效果
- ⌨️ 支持键盘空格键操作
- 🖱️ 点击外部区域关闭翻转卡片
- 💡 技能标签点击反馈效果
- 🎯 清晰的信息层级结构

## 如何使用

### 方法一：直接使用HTML代码（推荐）
1. 打开 `index.html` 文件
2. 复制所有HTML代码
3. 粘贴到Wiki页面的编辑区域
4. 修改内容为实际团队成员信息

### 方法二：分别引入CSS和JavaScript（适用于支持外部资源的Wiki系统）
1. 将 `styles.css` 和 `script.js` 上传到Wiki系统的资源目录
2. 在Wiki页面中引入CSS和JavaScript文件：
   ```html
   <link rel="stylesheet" href="styles.css">
   <script src="script.js"></script>
   ```
3. 复制HTML结构代码并粘贴到Wiki页面

## 组件结构说明

### 卡片容器
```html
<div class="single-member-card-container">
    <!-- 成员卡片 -->
</div>
```

### 单张成员卡片
```html
<div class="member-card" onclick="this.classList.toggle('flipped')">
    <div class="card-inner">
        <!-- 卡片正面 -->
        <div class="card-front">
            <img src="头像链接" alt="成员头像" class="front-avatar">
            <h2 class="front-name">成员姓名</h2>
            <p class="card-hint">点击卡片查看详细信息</p>
        </div>
        <!-- 卡片背面 -->
        <div class="card-back">
            <h3 class="back-title">成员姓名</h3>
            <div class="back-info"><strong>角色：</strong>成员角色</div>
            <div class="back-info"><strong>部门：</strong>所属部门</div>
            <div class="back-info"><strong>邮箱：</strong>成员邮箱</div>
            <div class="back-description">成员详细描述...</div>
            <div class="back-skills">
                <span class="back-skill-tag">技能1</span>
                <span class="back-skill-tag">技能2</span>
                <!-- 可添加更多技能标签 -->
            </div>
            <div class="back-links">
                <a href="链接地址" class="back-link">链接1</a>
                <a href="链接地址" class="back-link">链接2</a>
                <!-- 可添加更多链接 -->
            </div>
        </div>
    </div>
</div>
```

## 定制方法

### 1. 替换头像
将 `src` 属性中的URL替换为实际头像图片的链接：
```html
<img src="https://example.com/avatar.jpg" alt="成员头像" class="front-avatar">
```

### 2. 修改基本信息
更新姓名、角色、部门和邮箱等信息：
```html
<h2 class="front-name">张三</h2>
<h3 class="back-title">张三</h3>
<div class="back-info"><strong>角色：</strong>队长</div>
<div class="back-info"><strong>部门：</strong>实验部</div>
<div class="back-info"><strong>邮箱：</strong>zhangsan@example.com</div>
```

### 3. 调整成员描述
修改 `back-description` 中的内容：
```html
<div class="back-description">
    负责团队整体协调和项目规划，拥有丰富的iGEM参赛经验。
    擅长项目管理、分子生物学实验和编程。
</div>
```

### 4. 修改技能标签
添加或删除技能标签：
```html
<div class="back-skills">
    <span class="back-skill-tag">技能1</span>
    <span class="back-skill-tag">技能2</span>
    <span class="back-skill-tag">新增技能</span>
    <!-- 删除不需要的技能标签 -->
</div>
```

### 5. 添加链接
修改链接的 `href` 属性：
```html
<div class="back-links">
    <a href="https://example.com/profile" class="back-link">个人主页</a>
    <a href="https://github.com/username" class="back-link">GitHub</a>
    <a href="https://linkedin.com/in/username" class="back-link">LinkedIn</a>
    <!-- 可添加更多链接 -->
</div>
```

### 6. 调整卡片尺寸
修改 `styles.css` 中的卡片尺寸：
```css
.member-card {
    width: 350px; /* 默认宽度 */
    height: 450px; /* 默认高度 */
}
```

### 7. 调整颜色主题
修改 `styles.css` 中的颜色属性：
```css
.card-front {
    background-color: #ffffff; /* 正面背景色 */
    border: 1px solid #e0e0e0; /* 边框颜色 */
}

.card-back {
    background-color: #f8f9fa; /* 背面背景色 */
    border: 1px solid #e0e0e0; /* 边框颜色 */
}
```

## 浏览器兼容性
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 交互功能说明
1. **点击翻转**：点击卡片任意位置可翻转卡片
2. **外部关闭**：点击卡片外部区域可关闭翻转卡片
3. **键盘支持**：按空格键可翻转卡片
4. **技能标签**：点击技能标签有反馈效果
5. **加载动画**：卡片加载时有淡入动画

## 定制建议
1. **保持简洁**：成员描述控制在2-3行，技能标签不超过8个
2. **高质量头像**：使用清晰、统一尺寸的头像照片
3. **一致风格**：所有成员卡片使用相同的风格和布局
4. **及时更新**：定期更新成员信息，确保准确性

## 许可证
本组件采用MIT许可证，可自由使用和修改。
