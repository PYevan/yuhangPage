// Each subtopic owns a set of concept references. Practice sets use the
// existing bank's many-to-many links, so one question can span topics.
(() => {
const topics = {
  task: ['W1–2','任务与数据','Learning tasks','先看训练时有没有给答案 y，再看要预测的是类别还是数值。',[
    ['1.1 1.2 1.5 1.8 1.9','机器怎样学习？ · T / E / P','用过去的成绩记录 E 练习预测及格与否 T，用新学生上的准确率 P 判断有没有进步。选模型表示、搜索方式和评价方法。深度学习属于 ML，ML 属于 AI。数据挖掘关注发现有用模式。'],
    ['2.1 2.2 2.3 2.4 1.3 1.4 1.11','看标签与输出 · Labels','一行是样本，特征 x 是输入，目标 y 是答案。从样本归纳 h(x)，希望能泛化到新数据。少量标签配合无标签数据是半监督学习，靠行动后的奖励学习是强化学习。','有 y → 分类或回归　｜　无 y → 可做聚类'],
    ['1.6 1.7','从问题到部署 · CRISP-DM','业务理解 → 数据理解 → 数据准备 → 建模 → 评估 → 部署。大数据的 3V 指规模 Volume、速度 Velocity、多样性 Variety。'],
    ['1.10 7.15','样本能代表未来吗？','错误标签会教错模型。缺少某类人群或极端值会让模型在这些情形下失准。检查测量方式、目标范围、难分的负例和真实标签。']
  ]],
  features: ['W5 / 9','特征与降维','Features & PCA','距离在高维里越来越难区分。先想清楚哪些信息值得保留。',[
    ['5.1 6.10 9.1','标准化与归一化 · Scaling','大尺度特征会主导 kNN 和 K-means 的距离，也可能拖慢梯度下降。均值、标准差和极值只从训练集估计。题目给总体用 N，样本方差用 N−1。','z = (x−μ)/σ　　min-max = (x−min)/(max−min)'],
    ['5.6 5.7 9.9 9.13','维度灾难 · Curse of dimensionality','特征可以单独有用、组合才有用、重复或无关。高维空间稀疏，找够邻居要扩大范围。可提取新特征，例如从车灯边缘得到形状。','均匀单位超立方体中，覆盖 k/N 的边长 ≈ (k/N)^(1/d)'],
    ['5.8 9.10 9.11 9.12','选择原特征 · Filter vs wrapper','d 个特征有 2ᵈ 个子集。Filter 用统计分数排序，快但可能漏掉交互。Wrapper 用模型验证分数比较子集。前向搜索逐个加入，遗传算法用位串、选择、交叉和变异。'],
    ['9.7','创建新坐标 · PCA / PCR','PCA 沿方差大的正交方向投影，得到不相关的主成分。再用这些分量回归叫 PCR。PCA 不看标签，低方差方向也可能对预测有用。']
  ]],
  tree: ['W2–3','决策树','Decision tree','每次选一个问题，让分出来的子组尽量纯。预测时从根走到叶子。',[
    ['2.5 2.6 2.7 2.8 3.1','熵与信息增益 · ID3','先数各类比例 p，再用各分支样本占比 q 加权。选信息增益最大的特征并递归。纯节点直接返回类别，特征用尽取多数类，空分支用父节点多数类。','H = −Σ pᵢ log₂ pᵢ　（0 项记 0，单位 bit）\nIG = H(父) − Σ qᵥ H(子ᵥ)'],
    ['3.5 3.6','连续值与多值偏好 · Gain ratio','排序后试类别变化处相邻数值的中点，比较两边的增益。唯一 ID 容易虚高，增益率用分支熵校正。Gini 降幅同样要对子节点加权。','T = (a+b)/2　　Gain ratio = IG/H(分支占比)\nGini = 1 − Σ pᵢ²'],
    ['3.2 3.3 3.8 3.11','噪声与剪枝 · Pruning','预剪枝限制深度、最小样本数或增益。后剪枝先长树，再用验证表现决定是否替换子树。标签冲突取多数，缺失值可按分支频率分配。'],
    ['3.7 3.9 3.10','模型比较 · C4.5 / OneR','树可读、能表示非线性规则，但贪心分裂未必全局最优，数据微变也可能改变整棵树。Stump 只分一次，OneR 只用一个特征，C4.5 支持增益率和剪枝。效果相近时优先简单模型。']
  ]],
  knn: ['W4–5','近邻 kNN','Nearest neighbours','同样的 k 个邻居，分类时投票，回归时取均值。',[
    ['4.1 4.2 4.3 5.4','怎么量距离？ · Minkowski','距离要非负、同一点才为零、对称、满足三角不等式。p=1 是 Manhattan，p=2 是 Euclidean。按属性类型选距离，用验证集比较。','dₚ = (Σ |xᵢ−yᵢ|ᵖ)^(1/p)，p ≥ 1'],
    ['5.2 5.3','方向与离散值 · Cosine / Hamming','非零向量的余弦只比方向。二进制向量中 a 是共同为 1 的位数，d 是共同为 0 的位数，m 是总位数。Hamming 数不同位。','cos = (x·y)/(‖x‖ ‖y‖)\nRussell–Rao = a/m　　Sokal–Michener = (a+d)/m'],
    ['4.4 4.6 5.5','排序 → 取 k 个 → 汇总','先按距离升序排。分类累加各类票重，回归用加权平均。若有零距离，先处理完全匹配的样本，避免除零。','常用 wᵢ = 1/dᵢ²　　ŷ = Σ wᵢyᵢ / Σ wᵢ'],
    ['4.5 4.7 5.9 5.10 5.11','怎么选 k？ · Lazy learning','k 小对噪声敏感，1-NN 新样本局部改变边界。k 大边界平滑，可能偏多数类。用交叉验证选 k。惰性学习保存样本、预测时计算，易更新但查询慢。Condensed 减少存储，Radius 固定半径。']
  ]],
  cluster: ['W6','K-means','Partitioning','没有答案可抄。让每个点靠近自己的簇中心，并让簇内平方和尽量小。',[
    ['6.3 6.13','手算一轮 · Assign → update','选 K 个中心 → 比到各中心的平方距离 → 分给最近中心 → 各簇逐坐标求均值。分配稳定后，用最终中心算每个点的平方距离之和。','μⱼ = 簇 j 中样本的均值\nSSE = Σⱼ Σᵢ∈簇ⱼ ‖xᵢ−μⱼ‖²'],
    ['6.5 6.6','初值与 K · Elbow','同一 K 多次重启取最小 SSE。Maximin 选离已有中心集合最远的点，K-means++ 倾向抽取较远的点。增大 K 通常能降低 SSE，看下降开始放缓处。'],
    ['6.4 6.7 6.11','什么时候失效？','紧凑、大小相近、近球形的簇更合适。平方距离放大离群点影响，均值被拉偏。注意量纲、空簇和局部最优。离群多可考虑 K-medoids，弯曲簇可考虑 DBSCAN。']
  ]],
  hierarchy: ['W6','层次聚类','Hierarchical','先看树上哪两组最早合并，再看切在什么高度。',[
    ['6.1 6.2','四类方法 · Clustering','无标签时用相似性发现群体。划分式如 K-means，层次式用树，密度式如 DBSCAN，模型式如 Gaussian mixture。'],
    ['6.8 6.12','合并、分裂与切树 · Dendrogram','凝聚式从每点一簇开始，反复合并最近的簇。分裂式从整体向下拆。合并高度表示不相似度。在两次合并之间画水平线，穿过几条竖枝就有几簇。','A、B 在 1 合并，C、D 在 2 合并，两组合于 6\n在高度 3 切开 → {A,B} 与 {C,D}']
  ]],
  quality: ['W6','聚类评估','Cluster validity','没有真实标签，看簇内紧不紧、簇间远不远。有参考标签，还可以比较样本对。',[
    ['6.9','内部与外部指标 · Silhouette / Dunn / Rand','a 为同簇其他点的平均距离，b 为到最近其他簇的平均距离。轮廓系数接近 1 表示合适，0 附近在边界，负值可能分错。同 K 比 SSE 越小越好。Dunn 越大越好。Rand 统计两种分组中同为一簇或同为异簇的样本对。','Silhouette = (b−a)/max(a,b)\nDunn = 最小簇间距 / 最大簇直径\nRand = 一致的样本对数 / [N(N−1)/2]']
  ]],
  linear: ['W8–9','线性回归','Linear regression','用特征的加权和预测连续值，找让平方误差尽量小的权重。',[
    ['8.1 8.6 9.2 9.3 9.8','直线也能拟合曲线？','单变量是一条直线，多变量是超平面。把 x² 或 x₁x₂ 当作新特征，预测可随 x 弯曲，但对参数仍然线性。','ŷ = b + Σ wⱼxⱼ　　多项式例子 ŷ = b + w₁x + w₂x²'],
    ['8.2','误差与代价 · Cost','先算每个预测与真实值的差，再平方求和。课程的 J 比 MSE 多除一个 2，求导时正好抵消。','eᵢ = ŷᵢ−yᵢ　　SSE = Σ eᵢ²\nMSE = SSE/N　　J = SSE/(2N)'],
    ['8.3 9.6','直接解 · Normal equation','一元回归先算斜率再算截距。矩阵解要求 XᵀX 可逆，共线时可用伪逆或正则化。特征很多时求逆开销大。','w = [NΣxy−ΣxΣy] / [NΣx²−(Σx)²]\nb = ȳ−w x̄　　θ = (XᵀX)⁻¹ Xᵀy']
  ]],
  gd: ['W8–9','梯度下降','GD / SGD','沿代价下降最快的方向走小步。梯度决定方向，学习率 α 决定步长。',[
    ['8.4','手算更新 · Batch GD','用旧参数算全体预测和误差，求每个梯度，再同时更新所有参数。截距对应 x₀=1。平方误差线性回归是凸问题，步长过大仍会发散。','gⱼ = Σᵢ (ŷᵢ−yᵢ)xᵢⱼ / N\nθⱼ ← θⱼ − αgⱼ'],
    ['8.5','一批还是一个？ · SGD','Batch 每次用全体，更新稳定但一步较贵。SGD 每次用一个随机样本，较快得到可用解，轨迹更抖，适合在线学习。尺度差异大时先标准化。']
  ]],
  classifier: ['W10','线性分类','Perceptron / Logistic','同一个线性分数 z，可以直接划边界，也可以先变成概率。',[
    ['10.2 10.3','硬阈值 · Perceptron','令 x₀=1，按题目的标签编码和等号规则判断类别。错分才更新。线性可分时可收敛到某条分界线，结果受顺序和初值影响。课件使用衰减学习率。','z = θ·x　　θⱼ ← θⱼ + α(y−h)xⱼ'],
    ['10.4','概率与损失 · Logistic regression','把 z 送进 sigmoid 得到正类概率。z=0 对应 0.5。判断真类后取其概率的负自然对数，越自信地犯错，损失越大。','p = 1/(1+exp(−z))\ny=1 时 L=−ln p　　y=0 时 L=−ln(1−p)'],
    ['10.1 10.5 10.6','三种线性模型怎么分？','Linear 输出无界数值，用平方误差，极端值可能拉偏阈值。Perceptron 用硬阈值输出类别。Logistic 输出概率，用可微的交叉熵训练，再按阈值分类。']
  ]],
  bayes: ['W11–12','贝叶斯分类','Bayes / Naive Bayes','先验代表原来的判断，看到证据后得到后验。先算各类分数，再归一化。',[
    ['11.1 11.2 11.3 11.6','联合、边缘与条件概率','概率处理信息不全时的不确定性。概率非负，样本空间概率为 1，互斥事件概率可加。联合表按行或列求和得到边缘概率。','P(A∪B) = P(A)+P(B)−P(A,B)\nP(A,B) = P(A|B)P(B)\nP(E) = Σ P(E|c)P(c)　（类别互斥且完备）'],
    ['11.4 11.7 11.8 11.9','逆向推断 · Prior → posterior','P(E|c) 是似然，P(c|E) 是后验。注意稀有类别的低先验。分母要包含所有产生证据的途径。连续更新时上一步后验成为下一步先验。','P(c|E) = P(E|c) P(c) / P(E)'],
    ['11.5 12.1','独立与条件独立 · Naive Bayes','独立时 P(A,B)=P(A)P(B)。朴素贝叶斯假设给定类别后各特征条件独立。只分类时比分数，要概率时再除以所有类的分数和。','score(c) = P(c) × ∏ⱼ P(xⱼ|c)'],
    ['12.2 12.3','零频与垃圾邮件 · Laplace','某一项为零会使整类乘积归零。离散属性的 V 是该属性取值数。多项式词袋忽略语序，按词频计数，分母用类内总词数加词表大小。先验是否平滑按题意。','加一平滑 = (出现次数+1)/(对应总数+V)']
  ]],
  network: ['W12','贝叶斯网络','Bayesian network','用有向无环图表达依赖，把一张庞大的联合表拆成局部条件概率表。',[
    ['12.4 12.5 12.7','画图与数参数 · DAG / CPT','先定顺序，逐个选足以解释依赖的父节点，再填条件概率表。例子 B → A ← E，A → J，A → M。布尔变量每种父节点组合只需一个自由概率。','P(x₁,…,xₙ) = ∏ᵢ P(xᵢ | parentsᵢ)\n全表 2ⁿ−1　　网络 Σᵢ 2^(父节点数ᵢ)'],
    ['12.6 12.9','条件独立 · Markov blanket','在 J ← A → M 这条路径上，知道 A 后路径被阻断。碰撞点 B → A ← E 则相反，观察 A 或其后代可能打开路径。判断独立要看所有路径。一个节点的马尔可夫毯含父、子、子节点的其他父节点。'],
    ['12.8 12.10','怎么学网络？ · K2 / TAN / BAN','用评分与搜索选择图结构，再从数据估计条件概率。NB 只让类别作特征的父节点。Selective NB 筛特征，TAN 每个特征最多多一个特征父节点，BAN 允许更一般的无环依赖。']
  ]],
  metrics: ['W7','预测评估','Metrics & ROC','先看题目关心哪种错误，再决定分母。漏掉正例和误报负例的代价可能完全不同。',[
    ['7.2 7.3','混淆矩阵 · Confusion matrix','先标清真实与预测轴。TP、TN 是判对，FP 是误报，FN 是漏报。多分类准确率看对角线之和。类别不均衡时先比较永远猜多数类的基线。','Accuracy = (TP+TN)/N　　Error = 1−Accuracy\nBaseline = 最大类样本数/N'],
    ['7.4 7.11','扫阈值 · ROC / AUC','分数从高到低，起点 (0,0)。每遇正例向上 1/P，负例向右 1/N₋，同分一起移动。理想点在左上角。AUC 用相邻点间梯形面积求和。','横轴 FPR = FP/(FP+TN)\n纵轴 TPR = Recall = TP/(TP+FN)'],
    ['7.5','回归误差 · MAE / RMSE','MAE 看平均偏差大小，MaxAE 看最坏情况，RMSE 对大误差更敏感。三者单位与目标相同。','MAE = Σ|eᵢ|/N　　MaxAE = max |eᵢ|\nRMSE = √(Σeᵢ²/N)']
  ]],
  validation: ['W7 / 9','泛化与选模','Generalisation','用训练集拟合、验证集选设置、测试集做最后报告。目标是在新数据上也表现好。',[
    ['7.1 7.6 7.7 7.9 7.10 7.18','划分数据 · Cross-validation','假设评估数据能代表部署场景。随机重复抽样可能漏掉样本。k 折轮流留一折验证，其余训练。分层保持类别比例，重复测量按人分组，每折单独拟合预处理。留一法 k=N。','4 折验证，V 为验证集，T 为训练集\nV T T T → T V T T → T T V T → T T T V\n拟合次数 = 设置数 × 重复数 × 折数（不含重训）'],
    ['3.4 9.4 9.5','欠拟合与过拟合 · Bias / variance','训练和验证都差，可能偏差高，可增加复杂度。训练好而验证差，可能方差高，可剪枝、增大近邻 k 或加强正则化。L1 能把系数压到零，L2 平滑收缩。通常不惩罚截距。','L1 惩罚 Σ|wⱼ|　　L2 惩罚 Σwⱼ²\n本题库 L2 手算 J = (SSE + λΣwⱼ²)/(2N)'],
    ['7.12','比较模型 · Paired t-test','同一划分上逐对作差，原假设为平均差为零。双侧检验比较 |t| 与临界值，再看差的方向。重叠训练集会让差值相关，可考虑校正检验。','t = 平均差 / (差的样本标准差 / √k)　　df = k−1'],
    ['7.8 7.13 7.14 7.16 7.17','改进模型 · Learning curve','先设基线，比较预处理和算法，再调参、复训、独立测试。学习曲线横轴为训练样本量，观察增加数据是否有帮助。Weka 提供图形界面，Python 可用 scikit-learn。']
  ]]
}
const map = $('exam-map')
const groups = Object.entries(topics).map(([id,[week,name,en,intro,rows]]) => {
  const refs = rows.flatMap(row=>row[0].split(' '))
  const questions = items.filter(x=>x.refs.some(r=>refs.includes(r)))
  return {id,week,name,en,intro,rows,refs,questions}
})
const byId = new Map(groups.map(g=>[g.id,g]))
const point = (id,subtitle) => {
  const g=byId.get(id)
  return `<button class="point" data-id="${id}"><span>${g.name}</span><small>${subtitle||g.en}</small></button>`
}
const plots = [
  [[13,34],[20,19],[38,27],[45,11],[15,11],[58,36],[72,27],[88,15],[85,32],[67,17]],
  [[10,35],[18,26],[28,32],[33,24],[41,28],[53,15],[65,21],[70,12],[82,16],[91,6]],
  [[17,15],[25,10],[24,21],[14,23],[42,34],[54,29],[52,39],[78,9],[83,20],[71,16]]
]
function plot(n){
  const paths=['<path d="M37 43L63 2" stroke-dasharray="4 3"/>','<path d="M5 38L95 6"/>','<g stroke-dasharray="3 2"><ellipse cx="20" cy="17" rx="16" ry="15"/><ellipse cx="49" cy="34" rx="15" ry="10"/><ellipse cx="77" cy="15" rx="16" ry="13"/></g>']
  return '<svg viewBox="0 0 100 46" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5">'+paths[n]+'</g>'+plots[n].map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+((n===0&&j>=5)||(n===2&&j>=7)?'#bd6033':n===2&&j<4?'#327bb2':'currentColor')+'"/>').join('')+'</svg>'
}
const lane = (n,title,eng,example,nodes) => `<div class="lane c${n}">
  <div class="task">${plot(n)}<strong>${title}</strong><small>${eng}</small><span>${example}</span></div>
  <div class="leaves">${nodes.map(([id,text])=>point(id,text)).join('')}</div></div>`
map.innerHTML = `
<div class="maphead"><div><a href="#quiz" class="back">← 返回刷题</a>　 / 　<a href="recall.html">概念速读</a></div>
  <label><input id="mapscope" type="checkbox"> 只看课件范围的练习</label></div>
<div class="maptitle"><div><h1>CT5170 <span>考试知识图</span></h1>
<p>W1–12　·　${cardMap.size} 张概念卡　·　${items.length} 道题（含拓展）</p></div>
<div class="lookup"><input id="findtopic" type="search" autocomplete="off" placeholder="查考点、公式或题号，如 IG、B1.02c" aria-label="在图中搜索"><div id="results" hidden></div></div></div>
<div class="layout">
<section class="diagram" aria-label="机器学习任务与算法关系图">
<div class="step"><b>01</b> 明确任务，准备特征</div>
<div class="pair">${point('task','标签 y 决定任务')}<i>→</i>${point('features','从原始数据得到 x')}</div>
<div class="step"><b>02</b> 同一组学生数据，三种问题<small>点节点看考点</small></div>
<div class="parents"><div>监督学习 · 有标签</div><div>无监督 · 无标签</div></div>
<div class="lanes">
${lane(0,'分类','Classification','能否及格？',[['tree','按条件分支'],['knn','邻居投票'],['classifier','感知机 / Logistic'],['bayes','Naive Bayes'],['network','依赖与推断']])}
${lane(1,'回归','Regression','会考多少分？',[['linear','拟合数值'],['gd','迭代求权重'],['knn','邻居取均值']])}
${lane(2,'聚类','Clustering','哪些学生相似？',[['cluster','分配再求均值'],['hierarchy','合并或分裂'],['quality','紧密与分离']])}
<div class="compare"><b>同一个字母，三种含义</b>
<span>kNN 的 k 决定问几个邻居</span>
<span>K-means 的 K 决定分几簇</span>
<span>k 折验证的 k 决定轮换几次</span></div>
</div>
<div class="step"><b>03</b> 检验预测能否泛化</div>
<div class="pair">${point('metrics','混淆矩阵 / ROC / 误差')}<i>↔</i>${point('validation','交叉验证 / 正则化')}</div>
</section>
<section class="focus" id="focusmap" tabindex="-1" aria-label="考点详解"></section>
</div>
<div class="units"><b>计算专项</b><div id="unitlinks"></div></div>
<p class="footnote">按现有题库整理，部分题目跨多个考点。课件、教程与拓展的标记沿用原题库，实际考试范围以老师通知为准。</p>`
const focus=$('focusmap'), search=$('findtopic'), results=$('results')
const strict=$('mapscope')
let selected='task', originalTitle=document.title
function related(g,refs){
  return g.questions.filter(q=>(!strict.checked||!q.extra)&&(!refs||q.refs.some(r=>refs.includes(r))))
}
function practice(label,qs,kind='mixed',name=label){
  if(!qs.length) return ''
  return `<button class="drill" data-ids="${qs.map(q=>q.id).join(',')}" data-mode="${kind}" data-label="${esc(name)}">${esc(label)} <b>${qs.length}</b> ↗</button>`
}
function showTopic(id,jump=false){
  const g=byId.get(id)||groups[0]
  selected=g.id
  $('openmap').href='#map/'+selected
  for(const btn of map.querySelectorAll('.point'))btn.setAttribute('aria-pressed',String(btn.dataset.id===selected))
  const qs=related(g)
  const sets=[['qa','概念'],['calc','计算'],['exam','模拟'],['gap','补漏']]
  focus.innerHTML=`<div class="focushead"><span>${g.week}</span><a href="#map" id="goup">↑ 回到全图</a></div>
  <h2>${g.name} <span>${g.en}</span></h2><p class="lead">${g.intro}</p>
  <div class="drills">${sets.map(([k,label])=>practice(label,qs.filter(q=>deck(q)===k),k,g.name+' · '+label)).join('')}</div>
  <div class="topics">${g.rows.map(([refs,label,body,formula],j)=>{
    const part=related(g,refs.split(' '))
    return `<section class="subtopic"><div class="subtitle"><h3>${label}</h3>${practice('练',part,'mixed',label)}</div>
       <p>${body}</p>${formula?'<div class="math">'+formula+'</div>':''}
       <details><summary>关联概念 · ${refs.split(' ').map(r=>'Q'+r).join(' / ')}</summary>
       ${part.filter(x=>x.p==='qa').map(x=>practice(x.id+' '+x.q,[x],'qa',x.id)).join('')||'当前筛选未包含这些概念卡。'}</details>
       </section>`
  }).join('')}</div>
  <div class="endlinks"><span>已掌握 ${count(qs,'known')} / ${qs.length}</span>${practice('待复习',qs.filter(q=>state.stat[q.id]==='again'),'mixed',g.name+' · 待复习')}</div>`
  $('unitlinks').innerHTML=['决策树','概率','朴素贝叶斯','距离与近邻','聚类','评估','回归','短公式'].map((name,k)=>practice('B'+(k+1)+' '+name,items.filter(x=>x.unit===k+1&&(!strict.checked||!x.extra)),'calc','B'+(k+1)+' '+name)).join('')
  if(jump){
    focus.focus({preventScroll:true})
    if(matchMedia('(max-width: 930px)').matches||focus.getBoundingClientRect().top<0)focus.scrollIntoView({block:'start'})
  }
}
function lookup(){
  const s=search.value.trim().toLowerCase()
  results.hidden=!s
  if(!s)return
  const contains=text=>text.toLowerCase().includes(s)
  const found=groups.filter(g=>contains([g.name,g.week,g.en,g.intro,...g.rows.flat()].join(' ')))
  const hits=items.filter(x=>(!strict.checked||!x.extra)&&contains([x.id,x.t,x.q,x.cn,x.hint||''].join(' ')))
  hits.sort((a,b)=>Number(b.id.toLowerCase()===s)-Number(a.id.toLowerCase()===s))
  results.innerHTML=found.map(g=>`<button data-id="${g.id}">${g.week}　${g.name} · ${g.en}</button>`).join('')+
    hits.slice(0,20).map(x=>practice(x.id+'　'+x.q,[x],deck(x),x.id)).join('')+(hits.length>20?practice('练习全部匹配题',hits,'mixed','搜索结果'):'')
  if(!results.innerHTML)results.textContent='没有找到，试试英文关键词或原题编号。'
}
search.oninput=search.onfocus=lookup
search.onkeydown=e=>{
  if(e.key==='Escape')results.hidden=true
  if(e.key==='Enter')results.querySelector('button')?.click()
}
document.addEventListener('click',e=>{if(!e.target.closest('.lookup'))results.hidden=true})
function renderMap(){
  const active=location.hash==='#map'||location.hash.startsWith('#map/')
  map.hidden=!active
  $('quizpane').hidden=active
  document.body.classList.toggle('mapping',active)
  document.title=active?'CT5170 · 考试知识图':originalTitle
  if(active){
    results.hidden=true
    strict.checked=$('strict').checked
    showTopic(location.hash.split('/')[1]||selected)
    window.scrollTo(0,0)
  }
}
strict.onchange=()=>{
  $('strict').checked=strict.checked
  $('strict').onchange()
  showTopic(selected)
}
map.onclick=e=>{
  const btn=e.target.closest('button')
  if(e.target.closest('#goup')){
    e.preventDefault()
    map.querySelector('[aria-pressed=true]').focus({preventScroll:true})
    window.scrollTo(0,0)
  }
  if(!btn)return
  results.hidden=true
  search.value=''
  if(btn.dataset.id){
    history.replaceState(null,'','#map/'+btn.dataset.id)
    showTopic(btn.dataset.id,true)
  }else if(btn.dataset.ids){
    clearFilters()
    mode=btn.dataset.mode
    mapSet=new Set(btn.dataset.ids.split(','))
    $('setlabel').textContent=btn.dataset.label
    filters()
    location.hash='quiz'
    window.scrollTo(0,0)
  }
}
window.addEventListener('hashchange',renderMap)
renderMap()
})()
