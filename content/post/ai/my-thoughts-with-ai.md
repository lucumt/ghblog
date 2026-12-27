---
title: "AI时代的个人思考"
date: 2026-12-27T20:45:17+08:00
lastmod: 2026-12-27T20:45:17+08:00
draft: true
keywords: []
description: ""
tags: []
categories: []
author: "Rosen Lu"

# You can also close(false) or open(true) something for this content.
# P.S. comment can only be closed
comment: true
toc: true
autoCollapseToc: true
postMetaInFooter: false
hiddenFromHomePage: false
# You can also define another contentCopyright. e.g. contentCopyright: "This is another copyright."
contentCopyright: false
reward: false
mathjax: false
mathjaxEnableSingleDollar: false
mathjaxEnableAutoNumber: false
centerImage: false
borderImage: true
codeTabSeperator: "::"
moreMeta: true

# You unlisted posts you might want not want the header or footer to show
hideHeaderAndFooter: false

# You can enable or disable out-of-date content warning for individual post.
# Comment this out to use the global config.
#enableOutdatedInfoWarning: false

flowchartDiagrams:
  enable: false
  options: ""

sequenceDiagrams: 
  enable: false
  options: ""

mermaidDiagrams: 
  enable: false
  options: ""

highchartsDiagrams: 
  enable: false
  options: ""
---

AI在最近一年的发展愈来愈迅猛，记录一下个人的一些思考

<!--more-->

# 对AI的认知

不要过度偏激也不要过度悲观

个人特别反感在公司别人动不动就说你有没有问AI，用AI去搞定它等此类语言，获取确实我对AI的掌握欠缺，但是如果AI真的能搞定一切，那要你我做啥，直接财员广进不就得了？

认为AI无所不能和认为AI在特定领域比不上人工的都是不可取

前者涉及到人类社会的伦理相关，如果AI真的无所不能，我们是否回到了赛博世界，人类存在的意义是啥，难道真的要让位于硅基生命？

后者AI连黎曼猜想都能攻破，难道我们能比全球一代代顶尖的数学家还厉害么？

放平心态，当下最要紧的是保持身体和身心健康，来迎接这个快速变化的世界。

# 基本功不可少

AI是帮助我们从1到100，而不是从0到1，在AI时代能成功的人即使没有AI也能成功。

AI对大家都是一视同仁的（可能区别是对于AI的掌握程度与理解程度），如果自己能用AI成功，为啥别人用AI不能成功呢？

重点是在AI之外的能力，如业务理解能力

# 质量胜于数量

AI时代用数量替代质量没有意义，相反高质量的内容/成果更有意义

鄙人一直很鄙视那种利用AI批量制造软文/视频的人，对于生成的内容不加审核与用心设计，期望着以数量换质量，这种人有时候有一种类似风险投资的心理：幻想100部视频中有一部成功了就能把成本全部收回并大赚一笔。

不尊重内容只想快速致富的人也得到读者和市场的尊重

stackoverflow虽然现阶段流量下滑了，或许其有一天可能会消失，但是stackoverflow严谨的提问、分享与审核精神永存！

# 美丽的陷阱

AI写的代码有时候会各方面都很规范，很完美，但是隐藏漏洞，这种代码比表面看起来有问题的代码更危险，真小人与伪君子的区别。

说实话对于此部分我没想到特别好的应对方案，或许用另一个更强的AI agent能解决此问题，但是我们如何把公司/个人长时间的业务积累完全准确的告诉AI呢，难道真的要等到马斯克的脑机接口实现？

# 代码分级审核

AI编码的产出速率已经远远大于人类的review能力，我们不可能全部进行code review，但是完全不review也不可行。

个人目前想到的是对其进行分级review，将

以电商系统为例，按优先级从高到低分为 L1 / L2 / L3 三级：优先级越高，异常影响越大，Review 要求越严格。

![电商系统功能分级与处理措施](/blog_img/ai/my-thoughts-with-ai/priority-concept-diagram.png "优先级概念图：分类与处理措施")

# 哪些领域是安全的

说实话基于AI这种发展速度个人认为没有哪些领域是安全的，但是可以就受影响的大小排序。

对于硬件部分而言，用AI的试错与测试成本太高（不排除具身智能的进化）。

AI写软件相关的代码时，若由于个人需求表述不明确或其他原因导致AI生成的代码测试后不符合预期，可以很快的重写，除了耗费token与时间之外，几乎没有其它的成本。

但是如果涉及到硬件领域，虽然AI写代码的速度依旧飞快，但是我们的测试成本却是固定的，譬如一块电路板的最高电压是24V，AI写代码时为了进行边界条件测试将最高电压设置为48V直接导致电路板烧坏，此时我们更换电路板的成本与速度就远逊于AI写代码的速度。

缅A目前看来也不会受到AI的冲击（量化机构和汪汪队不好评估）