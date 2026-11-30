# css学习笔记

## 1.css概念及使用方法



CSS(Casscading Style Sheets)用于渲染HTML元素标签的样式。简单说就是提升HTML颜值的。

CSS 可以通过以下方式添加到HTML中:

- **内联样式**：写在 HTML 标签的 `style` 属性中。（在开始标签中写style）
- **内部样式表**：写在`<head>`标签内的 `<style>` 标签中。
- **外部样式表**：单独的 `.css` 文件，通过 `<link>` 引入。

最好的方式是通过外部引用CSS文件.



内部样式表是通过<style></style>实现的

外部应用是通过<link> 实现的

| 标签                    | 描述             |
| ----------------------- | ---------------- |
| <style> (需要结束标签)  | 定义文本样式     |
| <link> (不需要结束标签) | 定义资源引用地址 |



## 2.CSS语法

CSS声明总是以分号 **;** 结束，声明总以大括号 **{}** 括起来:

```
p {color:red; text-align:center;}
```

可见这和python中的字典是很像的，不过要注意要用 “ ; ” 分隔

CSS自带id和class选择器

### id 选择器

id 选择器可以为标有特定 id 的 HTML 元素指定特定的样式。

HTML元素以id属性来设置id选择器,CSS 中 id 选择器以 "#" 来定义。

`#id1 {`

`color:red;`

`text-align:center;`

`}`

### class 选择器

class 选择器用于描述一组元素的样式，class 选择器有别于id选择器，class可以在多个元素中使用。

class 选择器在 HTML 中以 class 属性表示, 在 CSS 中，类选择器以一个点 **.** 号显示

`.center {text-align:center;}`



