// AI Tutor - Comprehensive Course Curriculum
// Part 1: Foundational Courses

export const courses = [
    // ============================================
    // COURSE 1: INTRODUCTION TO AI (12 lessons)
    // ============================================
    {
        id: 'intro-to-ai',
        title: 'Introduction to AI',
        description: 'Master the foundational concepts of Artificial Intelligence, from its history to modern applications.',
        level: 'Beginner',
        duration: '6 hours',
        lessons: [
            {
                id: 'ai-history',
                title: 'The History of AI',
                content: `Artificial Intelligence has a rich history spanning decades of research and innovation.

### The Dawn of AI (1940s-1950s)
The concept of thinking machines emerged with pioneers like Alan Turing, who proposed the famous Turing Test in 1950.

### Key Milestones
* **1943:** McCulloch & Pitts create first mathematical model of a neural network
* **1950:** Alan Turing publishes "Computing Machinery and Intelligence"
* **1956:** Dartmouth Conference - AI is officially born as a field
* **1966:** ELIZA chatbot created at MIT
* **1997:** Deep Blue defeats Garry Kasparov
* **2011:** IBM Watson wins Jeopardy!
* **2012:** AlexNet wins ImageNet, sparking deep learning revolution
* **2016:** AlphaGo defeats Lee Sedol
* **2022:** ChatGPT brings LLMs mainstream`,
                resources: [
                    { title: "Computing Machinery and Intelligence (Turing, 1950)", url: "https://academic.oup.com/mind/article/LIX/236/433/986238" },
                    { title: "Dartmouth AI Proposal (1955)", url: "http://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf" }
                ],
                type: 'reading'
            },
            {
                id: 'ai-types',
                title: 'Types of AI: ANI, AGI, and ASI',
                content: `AI systems are classified by their capability levels.

### Artificial Narrow Intelligence (ANI)
Also called "Weak AI" - designed for specific tasks only.
* Examples: Siri, Chess engines, Recommendation systems
* Current state of all deployed AI systems

### Artificial General Intelligence (AGI)
Hypothetical AI with human-level reasoning across all domains.
* Can transfer knowledge between tasks
* Self-improvement capabilities
* Still theoretical

### Artificial Superintelligence (ASI)
Intelligence surpassing all human cognitive abilities.
* Could solve problems beyond human comprehension
* Raises significant safety concerns`,
                resources: [
                    { title: "Superintelligence: Paths, Dangers, Strategies (Bostrom)", url: "https://www.amazon.com/Superintelligence-Dangers-Strategies-Nick-Bostrom/dp/0198739834" }
                ],
                type: 'reading'
            },
            {
                id: 'ai-vs-ml-vs-dl',
                title: 'AI vs ML vs Deep Learning',
                content: `Understanding the relationship between AI, ML, and DL.

### Artificial Intelligence
The broadest concept - machines that can perform tasks requiring human intelligence.

### Machine Learning
A subset of AI where systems learn from data without explicit programming.
* Statistical methods
* Pattern recognition
* Improves with more data

### Deep Learning
A subset of ML using neural networks with many layers.
* Automatic feature extraction
* Requires large datasets
* Powers modern breakthroughs`,
                resources: [
                    { title: "Deep Learning (Nature, 2015)", url: "https://www.nature.com/articles/nature14539" }
                ],
                type: 'reading'
            },
            {
                id: 'ai-applications',
                title: 'Real-World AI Applications',
                content: `AI is transforming every industry.

### Healthcare
* Medical image diagnosis
* Drug discovery
* Personalized treatment plans

### Finance
* Fraud detection
* Algorithmic trading
* Credit scoring

### Transportation
* Self-driving cars
* Traffic optimization
* Predictive maintenance

### Entertainment
* Content recommendations
* Game AI
* Music/Art generation`,
                resources: [
                    { title: "AI in Healthcare (McKinsey)", url: "https://www.mckinsey.com/industries/healthcare/our-insights" }
                ],
                type: 'reading'
            },
            {
                id: 'turing-test',
                title: 'The Turing Test Explained',
                content: `Alan Turing's famous test for machine intelligence.

### The Imitation Game
A human evaluator converses with both a human and machine without knowing which is which.

### Passing Criteria
If the evaluator cannot reliably distinguish machine from human, the machine "passes."

### Criticisms
* Chinese Room argument (Searle)
* Tests imitation, not understanding
* Modern alternatives: Winograd Schema Challenge`,
                resources: [
                    { title: "Computing Machinery and Intelligence", url: "https://academic.oup.com/mind/article/LIX/236/433/986238" }
                ],
                type: 'reading'
            },
            {
                id: 'symbolic-ai',
                title: 'Symbolic AI and Expert Systems',
                content: `The classical approach to AI using logic and rules.

### What is Symbolic AI?
Uses human-readable symbols and rules to represent knowledge.

### Expert Systems
* MYCIN: Medical diagnosis (1970s)
* DENDRAL: Chemical analysis
* Rule-based reasoning

### Limitations
* Brittleness
* Knowledge acquisition bottleneck
* Cannot handle uncertainty well`,
                resources: [
                    { title: "Expert Systems: Principles and Programming", url: "https://www.amazon.com/Expert-Systems-Principles-Programming-Fourth/dp/0534384471" }
                ],
                type: 'reading'
            },
            {
                id: 'knowledge-representation',
                title: 'Knowledge Representation',
                content: `How AI systems store and use knowledge.

### Semantic Networks
Graphs connecting concepts with labeled relationships.

### Frames
Structured representations with slots and values.

### Ontologies
Formal specifications of concepts in a domain.
* OWL (Web Ontology Language)
* RDF (Resource Description Framework)`,
                resources: [
                    { title: "Knowledge Representation and Reasoning", url: "https://www.amazon.com/Knowledge-Representation-Reasoning-Ronald-Brachman/dp/1558609326" }
                ],
                type: 'reading'
            },
            {
                id: 'search-algorithms',
                title: 'Search Algorithms in AI',
                content: `Finding solutions through systematic exploration.

### Uninformed Search
* Breadth-First Search (BFS)
* Depth-First Search (DFS)
* Uniform Cost Search

### Informed Search
* A* Algorithm
* Greedy Best-First
* Heuristic functions

### Adversarial Search
* Minimax Algorithm
* Alpha-Beta Pruning
* Used in game AI`,
                resources: [
                    { title: "Artificial Intelligence: A Modern Approach (Russell & Norvig)", url: "http://aima.cs.berkeley.edu/" }
                ],
                type: 'reading'
            },
            {
                id: 'planning',
                title: 'Automated Planning',
                content: `AI systems that create action sequences to achieve goals.

### Classical Planning
* STRIPS representation
* State-space search
* Plan-space search

### Modern Planning
* Hierarchical Task Networks (HTN)
* Probabilistic planning
* Real-time planning`,
                resources: [
                    { title: "Automated Planning: Theory and Practice", url: "https://www.amazon.com/Automated-Planning-Practice-Malik-Ghallab/dp/1558608567" }
                ],
                type: 'reading'
            },
            {
                id: 'reasoning-uncertainty',
                title: 'Reasoning Under Uncertainty',
                content: `Handling incomplete and uncertain information.

### Probability Theory
Foundation for uncertain reasoning.

### Bayesian Networks
* Directed acyclic graphs
* Conditional probability tables
* Inference algorithms

### Fuzzy Logic
* Degrees of truth
* Linguistic variables
* Real-world applications`,
                resources: [
                    { title: "Probabilistic Reasoning in Intelligent Systems", url: "https://www.amazon.com/Probabilistic-Reasoning-Intelligent-Systems-Plausible/dp/1558604790" }
                ],
                type: 'reading'
            },
            {
                id: 'agents-environments',
                title: 'Intelligent Agents and Environments',
                content: `The agent-environment paradigm in AI.

### What is an Agent?
An entity that perceives and acts upon its environment.

### Types of Agents
* Simple reflex agents
* Model-based agents
* Goal-based agents
* Utility-based agents
* Learning agents

### Environment Properties
* Observable vs Partially Observable
* Deterministic vs Stochastic
* Episodic vs Sequential`,
                resources: [
                    { title: "AIMA Chapter 2: Intelligent Agents", url: "http://aima.cs.berkeley.edu/" }
                ],
                type: 'reading'
            },
            {
                id: 'future-of-ai',
                title: 'The Future of AI',
                content: `Where is AI headed?

### Near-term Trends
* Multimodal AI
* AI agents and automation
* Edge AI

### Long-term Possibilities
* Artificial General Intelligence
* Brain-computer interfaces
* AI in scientific discovery

### Challenges Ahead
* Safety and alignment
* Energy efficiency
* Governance and regulation`,
                resources: [
                    { title: "AI 2041: Ten Visions for Our Future", url: "https://www.amazon.com/AI-2041-Ten-Visions-Future/dp/0593238292" }
                ],
                type: 'reading'
            }
        ]
    },

    // ============================================
    // COURSE 2: MATHEMATICS FOR AI (15 lessons)
    // ============================================
    {
        id: 'math-for-ai',
        title: 'Mathematics for AI',
        description: 'Master the essential mathematical foundations: linear algebra, calculus, probability, and statistics.',
        level: 'Beginner',
        duration: '10 hours',
        lessons: [
            {
                id: 'vectors-matrices',
                title: 'Vectors and Matrices',
                content: `The building blocks of machine learning computations.

### Vectors
* Ordered lists of numbers
* Represent data points, features, embeddings
* Operations: addition, scaling, dot product

### Matrices
* 2D arrays of numbers
* Represent datasets, transformations, weights
* Operations: multiplication, transpose, inverse`,
                resources: [
                    { title: "Linear Algebra (MIT OpenCourseWare)", url: "https://ocw.mit.edu/courses/mathematics/18-06-linear-algebra-spring-2010/" }
                ],
                type: 'reading'
            },
            {
                id: 'matrix-operations',
                title: 'Matrix Operations',
                content: `Essential operations for ML algorithms.

### Matrix Multiplication
* Rows × Columns
* Order matters (non-commutative)
* Neural network forward pass

### Transpose
* Flip rows and columns
* (AB)ᵀ = BᵀAᵀ

### Inverse
* A × A⁻¹ = I (identity)
* Used in solving linear systems`,
                resources: [
                    { title: "3Blue1Brown: Essence of Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" }
                ],
                type: 'reading'
            },
            {
                id: 'eigenvalues',
                title: 'Eigenvalues and Eigenvectors',
                content: `Special vectors that reveal matrix properties.

### Definition
Av = λv where v is eigenvector, λ is eigenvalue.

### Applications in ML
* Principal Component Analysis (PCA)
* Spectral clustering
* Google PageRank algorithm

### Computing
* Characteristic polynomial
* Power iteration method`,
                resources: [
                    { title: "Eigenvalues and Eigenvectors (Khan Academy)", url: "https://www.khanacademy.org/math/linear-algebra/alternate-bases/eigen-everything/v/linear-algebra-introduction-to-eigenvalues-and-eigenvectors" }
                ],
                type: 'reading'
            },
            {
                id: 'derivatives',
                title: 'Derivatives and Gradients',
                content: `The foundation of optimization in ML.

### Derivative
* Rate of change of a function
* f'(x) = lim(h→0) [f(x+h) - f(x)]/h

### Partial Derivatives
* Derivatives with respect to one variable
* ∂f/∂x, ∂f/∂y

### Gradient
* Vector of all partial derivatives
* ∇f = [∂f/∂x₁, ∂f/∂x₂, ...]
* Points in direction of steepest ascent`,
                resources: [
                    { title: "Calculus (Khan Academy)", url: "https://www.khanacademy.org/math/calculus-1" }
                ],
                type: 'reading'
            },
            {
                id: 'chain-rule',
                title: 'The Chain Rule',
                content: `The mathematical backbone of backpropagation.

### Chain Rule
For composite functions: d/dx[f(g(x))] = f'(g(x)) × g'(x)

### Why It Matters
* Enables gradient computation through neural networks
* Each layer's gradient depends on subsequent layers
* Automatic differentiation relies on this`,
                resources: [
                    { title: "Backpropagation Calculus (3Blue1Brown)", url: "https://www.youtube.com/watch?v=tIeHLnjs5U8" }
                ],
                type: 'reading'
            },
            {
                id: 'optimization-basics',
                title: 'Optimization Basics',
                content: `Finding the best parameters for ML models.

### Convex vs Non-convex
* Convex: One global minimum
* Non-convex: Multiple local minima

### Gradient Descent
* Move in opposite direction of gradient
* θ = θ - α∇L(θ)
* Learning rate (α) is crucial

### Convergence
* Global vs local optima
* Saddle points
* Learning rate schedules`,
                resources: [
                    { title: "Convex Optimization (Boyd & Vandenberghe)", url: "https://web.stanford.edu/~boyd/cvxbook/" }
                ],
                type: 'reading'
            },
            {
                id: 'probability-basics',
                title: 'Probability Fundamentals',
                content: `The language of uncertainty in ML.

### Basic Concepts
* Sample space, events
* P(A) ∈ [0, 1]
* P(A ∪ B) = P(A) + P(B) - P(A ∩ B)

### Conditional Probability
* P(A|B) = P(A ∩ B) / P(B)
* Independence: P(A|B) = P(A)

### Bayes' Theorem
* P(A|B) = P(B|A)P(A) / P(B)
* Foundation of Bayesian ML`,
                resources: [
                    { title: "Probability Theory (MIT)", url: "https://ocw.mit.edu/courses/mathematics/18-05-introduction-to-probability-and-statistics-spring-2014/" }
                ],
                type: 'reading'
            },
            {
                id: 'distributions',
                title: 'Probability Distributions',
                content: `Common distributions in machine learning.

### Discrete Distributions
* Bernoulli: Binary outcomes
* Binomial: n Bernoulli trials
* Poisson: Count data

### Continuous Distributions
* Uniform: Equal probability
* Gaussian (Normal): Bell curve
* Exponential: Time between events

### Why They Matter
* Model assumptions
* Likelihood functions
* Generative models`,
                resources: [
                    { title: "Statistics 110: Probability (Harvard)", url: "https://projects.iq.harvard.edu/stat110" }
                ],
                type: 'reading'
            },
            {
                id: 'expectation-variance',
                title: 'Expectation and Variance',
                content: `Summarizing distributions with numbers.

### Expected Value
* E[X] = Σ x·P(X=x)
* "Average" outcome
* Linearity: E[aX + b] = aE[X] + b

### Variance
* Var(X) = E[(X - μ)²]
* Measures spread
* Var(aX + b) = a²Var(X)

### Covariance
* Measures joint variability
* Cov(X,Y) = E[(X-μₓ)(Y-μᵧ)]`,
                resources: [
                    { title: "Expectation and Variance (Khan Academy)", url: "https://www.khanacademy.org/math/statistics-probability" }
                ],
                type: 'reading'
            },
            {
                id: 'mle-map',
                title: 'Maximum Likelihood Estimation',
                content: `Estimating parameters from data.

### Likelihood Function
* L(θ|data) = P(data|θ)
* Probability of data given parameters

### MLE
* θ_MLE = argmax L(θ|data)
* Often maximize log-likelihood
* Foundation of many ML algorithms

### MAP Estimation
* Include prior: θ_MAP = argmax P(θ|data)
* Bayesian approach
* Regularization connection`,
                resources: [
                    { title: "MLE Explained (StatQuest)", url: "https://www.youtube.com/watch?v=XepXtl9YKwc" }
                ],
                type: 'reading'
            },
            {
                id: 'information-theory',
                title: 'Information Theory Basics',
                content: `Quantifying information and uncertainty.

### Entropy
* H(X) = -Σ P(x) log P(x)
* Measures uncertainty
* Higher entropy = more unpredictable

### Cross-Entropy
* H(P,Q) = -Σ P(x) log Q(x)
* Used as loss function in classification
* Cross-entropy loss

### KL Divergence
* D_KL(P||Q) = Σ P(x) log[P(x)/Q(x)]
* Measures distribution difference
* Used in VAEs, knowledge distillation`,
                resources: [
                    { title: "Information Theory (Cover & Thomas)", url: "https://www.amazon.com/Elements-Information-Theory-Telecommunications-Processing/dp/0471241954" }
                ],
                type: 'reading'
            },
            {
                id: 'statistics-basics',
                title: 'Statistical Inference',
                content: `Drawing conclusions from data.

### Hypothesis Testing
* Null hypothesis (H₀)
* Alternative hypothesis (H₁)
* p-values and significance

### Confidence Intervals
* Range of plausible values
* 95% CI interpretation
* Relation to hypothesis tests

### Bias-Variance Tradeoff
* Bias: Systematic errors
* Variance: Sensitivity to data
* Total error = Bias² + Variance + Noise`,
                resources: [
                    { title: "Statistics Fundamentals (StatQuest)", url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9" }
                ],
                type: 'reading'
            },
            {
                id: 'svd',
                title: 'Singular Value Decomposition',
                content: `A powerful matrix factorization technique.

### SVD Definition
* A = UΣVᵀ
* U: Left singular vectors
* Σ: Singular values (diagonal)
* V: Right singular vectors

### Applications
* Dimensionality reduction
* Recommendation systems
* Image compression
* Latent semantic analysis`,
                resources: [
                    { title: "SVD (3Blue1Brown)", url: "https://www.youtube.com/watch?v=vSczTbgc8Rc" }
                ],
                type: 'reading'
            },
            {
                id: 'tensors',
                title: 'Tensors and Tensor Operations',
                content: `Generalizing matrices to higher dimensions.

### What are Tensors?
* Scalars: 0D tensors
* Vectors: 1D tensors
* Matrices: 2D tensors
* Higher dimensions: 3D, 4D, ...

### Tensor Operations
* Element-wise operations
* Broadcasting
* Contraction and einsum

### In Deep Learning
* Images: 4D (batch, channels, height, width)
* Sequences: 3D (batch, time, features)`,
                resources: [
                    { title: "PyTorch Tensors", url: "https://pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html" }
                ],
                type: 'reading'
            },
            {
                id: 'numerical-stability',
                title: 'Numerical Stability',
                content: `Avoiding computational errors in ML.

### Floating Point Issues
* Limited precision (float32, float64)
* Overflow and underflow

### Log-Sum-Exp Trick
* Avoid underflow in softmax
* logsumexp(x) = max(x) + log(Σexp(x - max(x)))

### Gradient Clipping
* Prevent exploding gradients
* Norm clipping vs value clipping`,
                resources: [
                    { title: "Numerical Computation (Deep Learning Book)", url: "https://www.deeplearningbook.org/contents/numerical.html" }
                ],
                type: 'reading'
            }
        ]
    },

    // ============================================
    // COURSE 3: MACHINE LEARNING FUNDAMENTALS (20 lessons)
    // ============================================
    {
        id: 'machine-learning',
        title: 'Machine Learning Fundamentals',
        description: 'Comprehensive coverage of ML algorithms, from linear models to ensemble methods.',
        level: 'Intermediate',
        duration: '15 hours',
        lessons: [
            {
                id: 'ml-overview',
                title: 'What is Machine Learning?',
                content: `The science of getting computers to learn from data.

### Definition
"A computer program learns from experience E with respect to task T and performance measure P, if its performance improves with experience." - Tom Mitchell

### Types of Learning
* Supervised: Labeled data
* Unsupervised: Unlabeled data
* Reinforcement: Rewards and penalties

### The ML Pipeline
1. Data collection
2. Data preprocessing
3. Feature engineering
4. Model selection
5. Training
6. Evaluation
7. Deployment`,
                resources: [
                    { title: "Machine Learning (Tom Mitchell)", url: "https://www.cs.cmu.edu/~tom/mlbook.html" }
                ],
                type: 'reading'
            },
            {
                id: 'supervised-learning',
                title: 'Supervised Learning Deep Dive',
                content: `Learning from labeled examples.

### Classification
* Predicting discrete categories
* Binary vs multi-class
* Examples: Spam detection, image classification

### Regression
* Predicting continuous values
* Examples: House prices, stock prices

### Key Concepts
* Training set vs test set
* Overfitting vs underfitting
* Generalization`,
                resources: [
                    { title: "Supervised Learning (Coursera ML)", url: "https://www.coursera.org/learn/machine-learning" }
                ],
                type: 'reading'
            },
            {
                id: 'linear-regression',
                title: 'Linear Regression',
                content: `The simplest regression algorithm.

### Model
* y = w₀ + w₁x₁ + w₂x₂ + ... + ε
* Weights (w) and bias (w₀)

### Loss Function
* Mean Squared Error: (1/n)Σ(yᵢ - ŷᵢ)²
* Minimize using gradient descent or normal equation

### Normal Equation
* w = (XᵀX)⁻¹Xᵀy
* Closed-form solution
* Expensive for large datasets`,
                resources: [
                    { title: "Linear Regression (StatQuest)", url: "https://www.youtube.com/watch?v=nk2CQITm_eo" }
                ],
                type: 'reading'
            },
            {
                id: 'polynomial-regression',
                title: 'Polynomial Regression',
                content: `Capturing non-linear relationships.

### Extending Linear Regression
* Add polynomial features: x², x³, x₁x₂
* Still "linear" in parameters

### The Curse of Dimensionality
* Many features → sparse data
* Overfitting risk increases

### Feature Engineering
* Domain knowledge matters
* Interaction terms
* Basis functions`,
                resources: [
                    { title: "Polynomial Regression (Scikit-learn)", url: "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.PolynomialFeatures.html" }
                ],
                type: 'reading'
            },
            {
                id: 'regularization',
                title: 'Regularization: L1 and L2',
                content: `Preventing overfitting with penalties.

### L2 Regularization (Ridge)
* Loss + λΣwᵢ²
* Shrinks weights toward zero
* Keeps all features

### L1 Regularization (Lasso)
* Loss + λΣ|wᵢ|
* Can set weights exactly to zero
* Feature selection

### Elastic Net
* Combines L1 and L2
* Best of both worlds`,
                resources: [
                    { title: "Regularization (StatQuest)", url: "https://www.youtube.com/watch?v=Q81RR3yKn30" }
                ],
                type: 'reading'
            },
            {
                id: 'logistic-regression',
                title: 'Logistic Regression',
                content: `Classification using the logistic function.

### Sigmoid Function
* σ(z) = 1 / (1 + e⁻ᶻ)
* Outputs probability [0, 1]

### Binary Classification
* P(y=1|x) = σ(wᵀx + b)
* Decision boundary: P > 0.5

### Loss Function
* Cross-entropy (log loss)
* -[y log(p) + (1-y) log(1-p)]`,
                resources: [
                    { title: "Logistic Regression (StatQuest)", url: "https://www.youtube.com/watch?v=yIYKR4sgzI8" }
                ],
                type: 'reading'
            },
            {
                id: 'multiclass',
                title: 'Multi-class Classification',
                content: `Extending to more than two classes.

### One-vs-Rest (OvR)
* Train K binary classifiers
* Predict class with highest score

### One-vs-One (OvO)
* Train K(K-1)/2 classifiers
* Voting scheme

### Softmax Regression
* Direct multi-class extension
* P(y=k|x) = exp(wₖᵀx) / Σexp(wⱼᵀx)
* Cross-entropy loss`,
                resources: [
                    { title: "Softmax Regression", url: "https://www.deeplearningbook.org/contents/mlp.html" }
                ],
                type: 'reading'
            },
            {
                id: 'knn',
                title: 'K-Nearest Neighbors',
                content: `Learning by analogy.

### Algorithm
1. Store all training data
2. For new point, find K nearest neighbors
3. Vote (classification) or average (regression)

### Distance Metrics
* Euclidean: √Σ(xᵢ - yᵢ)²
* Manhattan: Σ|xᵢ - yᵢ|
* Cosine similarity

### Choosing K
* Small K: Overfitting
* Large K: Underfitting
* Cross-validation`,
                resources: [
                    { title: "KNN (StatQuest)", url: "https://www.youtube.com/watch?v=HVXime0nQeI" }
                ],
                type: 'reading'
            },
            {
                id: 'decision-trees',
                title: 'Decision Trees',
                content: `Tree-based models for classification and regression.

### Structure
* Internal nodes: Feature tests
* Branches: Test outcomes
* Leaf nodes: Predictions

### Splitting Criteria
* Gini impurity
* Entropy / Information gain
* Variance reduction (regression)

### Pruning
* Pre-pruning: Limit depth, min samples
* Post-pruning: Remove unhelpful branches`,
                resources: [
                    { title: "Decision Trees (StatQuest)", url: "https://www.youtube.com/watch?v=7VeUPuFGJHk" }
                ],
                type: 'reading'
            },
            {
                id: 'random-forests',
                title: 'Random Forests',
                content: `Ensemble of decision trees.

### Bagging
* Bootstrap samples
* Train multiple trees
* Average predictions (reduce variance)

### Random Feature Selection
* Each split considers random subset
* Decorrelates trees

### Advantages
* Handles high-dimensional data
* Robust to outliers
* Built-in feature importance`,
                resources: [
                    { title: "Random Forests (Breiman, 2001)", url: "https://link.springer.com/article/10.1023/A:1010933404324" }
                ],
                type: 'reading'
            },
            {
                id: 'gradient-boosting',
                title: 'Gradient Boosting',
                content: `Sequentially improving weak learners.

### Boosting Idea
* Train models sequentially
* Each model corrects previous errors

### Gradient Boosting
* Fit to residuals (gradients)
* Learning rate controls step size

### XGBoost, LightGBM, CatBoost
* Optimized implementations
* Regularization features
* Handling missing values`,
                resources: [
                    { title: "XGBoost Paper", url: "https://arxiv.org/abs/1603.02754" }
                ],
                type: 'reading'
            },
            {
                id: 'svm',
                title: 'Support Vector Machines',
                content: `Maximum margin classifiers.

### Linear SVM
* Find hyperplane with maximum margin
* Support vectors define the boundary

### Soft Margin
* Allow some misclassifications
* C parameter controls trade-off

### Kernel Trick
* Project to higher dimensions
* RBF, polynomial, sigmoid kernels
* Non-linear decision boundaries`,
                resources: [
                    { title: "SVM (StatQuest)", url: "https://www.youtube.com/watch?v=efR1C6CvhmE" }
                ],
                type: 'reading'
            },
            {
                id: 'naive-bayes',
                title: 'Naive Bayes Classifier',
                content: `Probabilistic classification using Bayes' theorem.

### Bayes' Theorem
* P(y|x) ∝ P(x|y) P(y)

### Naive Assumption
* Features are conditionally independent
* P(x₁,x₂,...|y) = ΠP(xᵢ|y)

### Variants
* Gaussian NB (continuous)
* Multinomial NB (text)
* Bernoulli NB (binary)`,
                resources: [
                    { title: "Naive Bayes (StatQuest)", url: "https://www.youtube.com/watch?v=O2L2Uv9pdDA" }
                ],
                type: 'reading'
            },
            {
                id: 'clustering-kmeans',
                title: 'K-Means Clustering',
                content: `Unsupervised learning: Grouping similar data.

### Algorithm
1. Initialize K centroids
2. Assign points to nearest centroid
3. Update centroids as cluster means
4. Repeat until convergence

### Choosing K
* Elbow method
* Silhouette score
* Domain knowledge

### Limitations
* Assumes spherical clusters
* Sensitive to initialization (K-means++)
* Must specify K`,
                resources: [
                    { title: "K-Means (StatQuest)", url: "https://www.youtube.com/watch?v=4b5d3muPQmA" }
                ],
                type: 'reading'
            },
            {
                id: 'hierarchical-clustering',
                title: 'Hierarchical Clustering',
                content: `Building a tree of clusters.

### Agglomerative (Bottom-up)
1. Start with each point as cluster
2. Merge closest clusters
3. Repeat until one cluster

### Linkage Methods
* Single: Minimum distance
* Complete: Maximum distance
* Average: Mean distance
* Ward: Minimize variance

### Dendrogram
* Visual representation
* Cut at different heights`,
                resources: [
                    { title: "Hierarchical Clustering", url: "https://www.youtube.com/watch?v=7xHsRkOdVwo" }
                ],
                type: 'reading'
            },
            {
                id: 'dbscan',
                title: 'DBSCAN: Density-Based Clustering',
                content: `Finding clusters of arbitrary shape.

### Core Concept
* Density-connected points form clusters
* No need to specify K

### Parameters
* ε (epsilon): Neighborhood radius
* MinPts: Minimum points for core

### Point Types
* Core points: ≥MinPts neighbors
* Border points: Near cores
* Noise points: Neither`,
                resources: [
                    { title: "DBSCAN Paper (1996)", url: "https://www.aaai.org/Papers/KDD/1996/KDD96-037.pdf" }
                ],
                type: 'reading'
            },
            {
                id: 'pca',
                title: 'Principal Component Analysis',
                content: `Dimensionality reduction via variance maximization.

### Idea
* Find directions of maximum variance
* Project data onto principal components

### Algorithm
1. Center the data
2. Compute covariance matrix
3. Find eigenvectors/eigenvalues
4. Select top k components

### Applications
* Visualization
* Noise reduction
* Feature extraction`,
                resources: [
                    { title: "PCA (StatQuest)", url: "https://www.youtube.com/watch?v=FgakZw6K1QQ" }
                ],
                type: 'reading'
            },
            {
                id: 'cross-validation',
                title: 'Cross-Validation',
                content: `Reliable model evaluation.

### K-Fold CV
1. Split data into K folds
2. Train on K-1, validate on 1
3. Repeat K times, average results

### Variants
* Stratified K-Fold (preserves class ratios)
* Leave-One-Out (K = n)
* Time Series Split (temporal data)

### Why It Matters
* Uses all data for training and validation
* More reliable than single split
* Hyperparameter tuning`,
                resources: [
                    { title: "Cross-Validation (Scikit-learn)", url: "https://scikit-learn.org/stable/modules/cross_validation.html" }
                ],
                type: 'reading'
            },
            {
                id: 'hyperparameter-tuning',
                title: 'Hyperparameter Tuning',
                content: `Finding the best model configuration.

### Grid Search
* Exhaustive search over parameter grid
* Expensive but thorough

### Random Search
* Random combinations
* Often more efficient
* Better for many parameters

### Bayesian Optimization
* Model the objective function
* Intelligent exploration
* Optuna, Hyperopt`,
                resources: [
                    { title: "Random Search for Hyper-Parameter Optimization", url: "https://www.jmlr.org/papers/v13/bergstra12a.html" }
                ],
                type: 'reading'
            },
            {
                id: 'model-evaluation',
                title: 'Model Evaluation Metrics',
                content: `Measuring model performance.

### Classification Metrics
* Accuracy: (TP+TN)/(TP+TN+FP+FN)
* Precision: TP/(TP+FP)
* Recall: TP/(TP+FN)
* F1 Score: Harmonic mean
* AUC-ROC: Area under ROC curve

### Regression Metrics
* MSE: Mean Squared Error
* RMSE: Root MSE
* MAE: Mean Absolute Error
* R²: Coefficient of determination

### Confusion Matrix
* Visualize classification results
* True/False Positives/Negatives`,
                resources: [
                    { title: "Precision and Recall (Wikipedia)", url: "https://en.wikipedia.org/wiki/Precision_and_recall" }
                ],
                type: 'reading'
            }
        ]
    },

    // ============================================
    // COURSE 4: DEEP LEARNING (18 lessons)
    // ============================================
    {
        id: 'deep-learning',
        title: 'Deep Learning & Neural Networks',
        description: 'Master neural network architectures from perceptrons to transformers.',
        level: 'Advanced',
        duration: '12 hours',
        lessons: [
            {
                id: 'perceptron',
                title: 'The Perceptron',
                content: `The simplest neural network unit.

### Structure
* Inputs × Weights + Bias
* Step activation function
* Binary output

### Learning Rule
* w = w + α(y - ŷ)x
* Converges for linearly separable data

### Limitations
* Cannot learn XOR
* Led to "AI Winter"`,
                resources: [
                    { title: "Perceptron (Rosenblatt, 1958)", url: "https://psycnet.apa.org/record/1959-09865-001" }
                ],
                type: 'reading'
            },
            {
                id: 'mlp',
                title: 'Multi-Layer Perceptrons',
                content: `Adding hidden layers for complex functions.

### Architecture
* Input layer → Hidden layers → Output layer
* Fully connected (dense) layers

### Activation Functions
* Sigmoid: σ(x) = 1/(1+e⁻ˣ)
* Tanh: (eˣ - e⁻ˣ)/(eˣ + e⁻ˣ)
* ReLU: max(0, x)

### Universal Approximation
* MLPs can approximate any continuous function`,
                resources: [
                    { title: "Neural Networks and Deep Learning (Book)", url: "http://neuralnetworksanddeeplearning.com/" }
                ],
                type: 'reading'
            },
            {
                id: 'backpropagation',
                title: 'Backpropagation Algorithm',
                content: `Training neural networks with gradient descent.

### Forward Pass
* Compute predictions layer by layer

### Backward Pass
* Compute gradients from output to input
* Chain rule for each layer
* Update weights: w = w - α∇L

### Computational Graph
* Nodes: Operations
* Edges: Data flow
* Automatic differentiation`,
                resources: [
                    { title: "Learning representations by back-propagating errors", url: "https://www.nature.com/articles/323533a0" }
                ],
                type: 'reading'
            },
            {
                id: 'activation-functions',
                title: 'Activation Functions Deep Dive',
                content: `Non-linearities that enable deep learning.

### ReLU Family
* ReLU: max(0, x)
* Leaky ReLU: max(αx, x)
* ELU: x if x>0, α(eˣ-1) otherwise
* GELU: x·Φ(x)

### Issues
* Dying ReLU problem
* Vanishing gradients (sigmoid/tanh)

### Modern Choices
* GELU for transformers
* SiLU/Swish for vision`,
                resources: [
                    { title: "Gaussian Error Linear Units (GELU)", url: "https://arxiv.org/abs/1606.08415" }
                ],
                type: 'reading'
            },
            {
                id: 'weight-init',
                title: 'Weight Initialization',
                content: `Starting point matters for training.

### Problems
* Too small: Vanishing gradients
* Too large: Exploding gradients

### Xavier/Glorot Initialization
* Var(w) = 2/(n_in + n_out)
* For sigmoid/tanh

### He Initialization
* Var(w) = 2/n_in
* For ReLU networks`,
                resources: [
                    { title: "Understanding Xavier Initialization", url: "https://proceedings.mlr.press/v9/glorot10a.html" }
                ],
                type: 'reading'
            },
            {
                id: 'optimizers',
                title: 'Optimization Algorithms',
                content: `Beyond vanilla gradient descent.

### SGD with Momentum
* v = βv + (1-β)∇L
* Accelerates convergence

### Adam
* Adaptive learning rates
* Combines momentum and RMSprop
* Default choice for many tasks

### Learning Rate Schedules
* Step decay, cosine annealing
* Warmup periods
* Cyclical learning rates`,
                resources: [
                    { title: "Adam: A Method for Stochastic Optimization", url: "https://arxiv.org/abs/1412.6980" }
                ],
                type: 'reading'
            },
            {
                id: 'batch-norm',
                title: 'Batch Normalization',
                content: `Normalizing activations for stable training.

### How It Works
* Normalize to zero mean, unit variance
* Learnable scale (γ) and shift (β)

### Benefits
* Faster training
* Higher learning rates
* Regularization effect

### Layer Norm Alternative
* Normalizes across features
* Better for transformers/RNNs`,
                resources: [
                    { title: "Batch Normalization Paper", url: "https://arxiv.org/abs/1502.03167" }
                ],
                type: 'reading'
            },
            {
                id: 'dropout',
                title: 'Dropout Regularization',
                content: `Preventing overfitting by dropping neurons.

### Training
* Randomly zero out neurons with probability p
* Prevents co-adaptation

### Inference
* Use all neurons
* Scale by (1-p)

### Variants
* DropConnect, DropBlock
* Spatial dropout for CNNs`,
                resources: [
                    { title: "Dropout Paper (Srivastava et al.)", url: "https://jmlr.org/papers/v15/srivastava14a.html" }
                ],
                type: 'reading'
            },
            {
                id: 'cnn-basics',
                title: 'Convolutional Neural Networks',
                content: `Neural networks for spatial data.

### Convolution Operation
* Slide filter across input
* Element-wise multiply and sum
* Detects local patterns

### Key Components
* Convolutional layers
* Pooling layers (max, average)
* Stride and padding

### Properties
* Translation equivariance
* Parameter sharing
* Hierarchical features`,
                resources: [
                    { title: "CS231n: CNNs for Visual Recognition", url: "http://cs231n.stanford.edu/" }
                ],
                type: 'reading'
            },
            {
                id: 'cnn-architectures',
                title: 'CNN Architectures',
                content: `Evolution of convolutional networks.

### LeNet (1998)
* First successful CNN for digits

### AlexNet (2012)
* Deeper, ReLU, dropout
* Won ImageNet

### VGG (2014)
* Very deep, 3x3 convolutions

### ResNet (2015)
* Skip connections
* Enables very deep networks (152+ layers)

### Modern: EfficientNet, ConvNeXt`,
                resources: [
                    { title: "Deep Residual Learning (ResNet)", url: "https://arxiv.org/abs/1512.03385" }
                ],
                type: 'reading'
            },
            {
                id: 'rnn-basics',
                title: 'Recurrent Neural Networks',
                content: `Neural networks for sequential data.

### Structure
* Hidden state carries information
* h_t = f(h_{t-1}, x_t)

### Applications
* Language modeling
* Time series
* Speech recognition

### Problems
* Vanishing/exploding gradients
* Long-term dependencies`,
                resources: [
                    { title: "The Unreasonable Effectiveness of RNNs", url: "http://karpathy.github.io/2015/05/21/rnn-effectiveness/" }
                ],
                type: 'reading'
            },
            {
                id: 'lstm-gru',
                title: 'LSTM and GRU',
                content: `Solving RNN gradient problems.

### LSTM
* Cell state for long-term memory
* Gates: forget, input, output
* Controls information flow

### GRU
* Simplified LSTM
* Update and reset gates
* Fewer parameters

### Bidirectional RNNs
* Process forward and backward
* Captures full context`,
                resources: [
                    { title: "LSTM Paper (Hochreiter & Schmidhuber)", url: "https://www.bioinf.jku.at/publications/older/2604.pdf" }
                ],
                type: 'reading'
            },
            {
                id: 'attention-mechanism',
                title: 'The Attention Mechanism',
                content: `Focusing on relevant parts of input.

### Intuition
* Weighted sum of values
* Weights based on query-key similarity

### Scaled Dot-Product Attention
* Attention(Q,K,V) = softmax(QKᵀ/√d_k)V

### Benefits
* Handles long-range dependencies
* Parallelizable
* Interpretable weights`,
                resources: [
                    { title: "Neural Machine Translation by Jointly Learning to Align and Translate", url: "https://arxiv.org/abs/1409.0473" }
                ],
                type: 'reading'
            },
            {
                id: 'transformer-architecture',
                title: 'The Transformer Architecture',
                content: `Attention is all you need.

### Key Innovation
* Self-attention replaces recurrence
* Parallel computation

### Components
* Multi-head attention
* Position-wise feed-forward
* Layer normalization
* Positional encoding

### Encoder-Decoder
* Encoder: Self-attention
* Decoder: Masked self-attention + cross-attention`,
                resources: [
                    { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762" }
                ],
                type: 'reading'
            },
            {
                id: 'transfer-learning',
                title: 'Transfer Learning',
                content: `Leveraging pre-trained models.

### Why It Works
* Lower layers learn general features
* Higher layers learn task-specific

### Approaches
* Feature extraction: Freeze backbone
* Fine-tuning: Update all weights
* Gradual unfreezing

### Pre-training Paradigms
* ImageNet for vision
* Language modeling for NLP`,
                resources: [
                    { title: "How transferable are features in DNNs?", url: "https://arxiv.org/abs/1411.1792" }
                ],
                type: 'reading'
            },
            {
                id: 'autoencoders',
                title: 'Autoencoders',
                content: `Learning compressed representations.

### Architecture
* Encoder: Input → Latent space
* Decoder: Latent → Reconstruction

### Types
* Vanilla autoencoders
* Variational (VAE): Probabilistic
* Denoising: Robust representations

### Applications
* Dimensionality reduction
* Anomaly detection
* Generation (VAE)`,
                resources: [
                    { title: "Auto-Encoding Variational Bayes", url: "https://arxiv.org/abs/1312.6114" }
                ],
                type: 'reading'
            },
            {
                id: 'loss-functions',
                title: 'Loss Functions',
                content: `Objectives for neural network training.

### Regression
* MSE, MAE, Huber loss

### Classification
* Cross-entropy
* Focal loss (class imbalance)

### Specialized
* Triplet loss (embeddings)
* Contrastive loss
* Perceptual loss (style transfer)`,
                resources: [
                    { title: "A Survey on Loss Functions", url: "https://arxiv.org/abs/2211.05659" }
                ],
                type: 'reading'
            },
            {
                id: 'nn-debugging',
                title: 'Debugging Neural Networks',
                content: `Diagnosing and fixing training issues.

### Common Problems
* Loss not decreasing: LR too high/low
* NaN losses: Numerical instability
* Overfitting: Regularization needed

### Debugging Strategies
* Overfit on small batch first
* Gradient checking
* Visualize activations
* Learning rate finder

### Tools
* TensorBoard, Weights & Biases
* Gradient histograms`,
                resources: [
                    { title: "A Recipe for Training Neural Networks", url: "http://karpathy.github.io/2019/04/25/recipe/" }
                ],
                type: 'reading'
            }
        ]
    },

    // ============================================
    // COURSE 5: NATURAL LANGUAGE PROCESSING (15 lessons)
    // ============================================
    {
        id: 'nlp',
        title: 'Natural Language Processing',
        description: 'From text preprocessing to large language models.',
        level: 'Advanced',
        duration: '10 hours',
        lessons: [
            {
                id: 'nlp-intro',
                title: 'Introduction to NLP',
                content: `Teaching machines to understand language.

### Why NLP is Hard
* Ambiguity (lexical, syntactic, semantic)
* Context dependence
* World knowledge required

### Applications
* Machine translation
* Sentiment analysis
* Question answering
* Text summarization
* Chatbots`,
                resources: [
                    { title: "Speech and Language Processing (Jurafsky)", url: "https://web.stanford.edu/~jurafsky/slp3/" }
                ],
                type: 'reading'
            },
            {
                id: 'text-preprocessing',
                title: 'Text Preprocessing',
                content: `Preparing text for ML models.

### Steps
* Lowercasing
* Tokenization
* Stopword removal
* Stemming/Lemmatization
* Punctuation removal

### Considerations
* Task-dependent choices
* Language-specific issues
* Information loss tradeoffs`,
                resources: [
                    { title: "NLTK Book", url: "https://www.nltk.org/book/" }
                ],
                type: 'reading'
            },
            {
                id: 'tokenization',
                title: 'Tokenization Deep Dive',
                content: `Breaking text into units.

### Word Tokenization
* Split on whitespace
* Handle punctuation

### Subword Tokenization
* Byte-Pair Encoding (BPE)
* WordPiece (BERT)
* SentencePiece
* Handles unknown words

### Trade-offs
* Vocabulary size
* Sequence length
* Morphological handling`,
                resources: [
                    { title: "BPE Paper", url: "https://arxiv.org/abs/1508.07909" }
                ],
                type: 'reading'
            },
            {
                id: 'word-embeddings',
                title: 'Word Embeddings',
                content: `Dense vector representations of words.

### Word2Vec
* Skip-gram: Predict context from word
* CBOW: Predict word from context
* Captures semantic similarity

### GloVe
* Global Vectors
* Co-occurrence statistics
* Word analogies

### Properties
* king - man + woman ≈ queen
* Semantic and syntactic relationships`,
                resources: [
                    { title: "Word2Vec Paper", url: "https://arxiv.org/abs/1301.3781" },
                    { title: "GloVe Paper", url: "https://nlp.stanford.edu/pubs/glove.pdf" }
                ],
                type: 'reading'
            },
            {
                id: 'language-modeling',
                title: 'Language Modeling',
                content: `Predicting the next word.

### Definition
* P(w_1, w_2, ..., w_n)
* Chain rule decomposition

### N-gram Models
* Markov assumption
* Count-based probabilities
* Smoothing techniques

### Neural Language Models
* RNN-based
* Transformer-based
* Perplexity metric`,
                resources: [
                    { title: "A Neural Probabilistic Language Model", url: "https://www.jmlr.org/papers/volume3/bengio03a/bengio03a.pdf" }
                ],
                type: 'reading'
            },
            {
                id: 'seq2seq',
                title: 'Sequence-to-Sequence Models',
                content: `Mapping sequences to sequences.

### Architecture
* Encoder: Input → Context vector
* Decoder: Context → Output sequence

### Applications
* Machine translation
* Summarization
* Dialogue systems

### Attention Improves
* Allows decoder to "look at" encoder states
* Handles long sequences better`,
                resources: [
                    { title: "Sequence to Sequence Learning", url: "https://arxiv.org/abs/1409.3215" }
                ],
                type: 'reading'
            },
            {
                id: 'bert',
                title: 'BERT: Bidirectional Encoding',
                content: `Pre-training for NLP understanding.

### Key Innovations
* Bidirectional self-attention
* Masked language modeling (MLM)
* Next sentence prediction (NSP)

### Fine-tuning
* Add task-specific head
* Train on downstream task
* State-of-the-art on many benchmarks

### Variants
* RoBERTa, ALBERT, DistilBERT
* Domain-specific: BioBERT, SciBERT`,
                resources: [
                    { title: "BERT Paper", url: "https://arxiv.org/abs/1810.04805" }
                ],
                type: 'reading'
            },
            {
                id: 'gpt-models',
                title: 'GPT and Autoregressive LMs',
                content: `Generative pre-training.

### GPT Architecture
* Decoder-only transformer
* Left-to-right language modeling
* Scales to billions of parameters

### Evolution
* GPT-1: Proof of concept
* GPT-2: Surprisingly capable
* GPT-3: Few-shot learning
* GPT-4: Multimodal

### In-Context Learning
* Learning from examples in prompt
* No weight updates`,
                resources: [
                    { title: "Language Models are Few-Shot Learners", url: "https://arxiv.org/abs/2005.14165" }
                ],
                type: 'reading'
            },
            {
                id: 'text-classification',
                title: 'Text Classification',
                content: `Categorizing text documents.

### Approaches
* Bag-of-words + ML classifier
* CNN for text
* RNN/LSTM
* Transformer fine-tuning

### Tasks
* Sentiment analysis
* Spam detection
* Topic classification
* Intent detection`,
                resources: [
                    { title: "Convolutional Neural Networks for Sentence Classification", url: "https://arxiv.org/abs/1408.5882" }
                ],
                type: 'reading'
            },
            {
                id: 'ner',
                title: 'Named Entity Recognition',
                content: `Identifying entities in text.

### Entity Types
* Person, Organization, Location
* Date, Money, Percent
* Domain-specific entities

### Approaches
* CRF with hand-crafted features
* BiLSTM-CRF
* Transformer-based

### BIO Tagging
* B-PER: Beginning of person
* I-PER: Inside person
* O: Outside any entity`,
                resources: [
                    { title: "Neural Architectures for NER", url: "https://arxiv.org/abs/1603.01360" }
                ],
                type: 'reading'
            },
            {
                id: 'machine-translation',
                title: 'Machine Translation',
                content: `Translating between languages.

### Statistical MT
* Phrase-based translation
* Alignment models

### Neural MT
* Seq2seq with attention
* Transformer-based (current SOTA)

### Challenges
* Low-resource languages
* Domain adaptation
* Preserving meaning and style`,
                resources: [
                    { title: "Google's Neural Machine Translation System", url: "https://arxiv.org/abs/1609.08144" }
                ],
                type: 'reading'
            },
            {
                id: 'qa-systems',
                title: 'Question Answering',
                content: `Systems that answer questions.

### Types
* Extractive: Find answer span in context
* Generative: Generate answer
* Knowledge-based: Query knowledge graph

### Datasets
* SQuAD: Reading comprehension
* TriviaQA, HotpotQA
* Natural Questions

### RAG (Retrieval-Augmented Generation)
* Retrieve relevant documents
* Generate answer from context`,
                resources: [
                    { title: "SQuAD Dataset", url: "https://arxiv.org/abs/1606.05250" }
                ],
                type: 'reading'
            },
            {
                id: 'text-generation',
                title: 'Text Generation Techniques',
                content: `Generating coherent text.

### Decoding Strategies
* Greedy: Pick highest probability
* Beam search: Keep top-k candidates
* Sampling: Random selection

### Controlling Quality
* Temperature: Randomness control
* Top-k sampling
* Top-p (nucleus) sampling

### Issues
* Repetition
* Hallucination
* Coherence over long texts`,
                resources: [
                    { title: "The Curious Case of Neural Text Degeneration", url: "https://arxiv.org/abs/1904.09751" }
                ],
                type: 'reading'
            },
            {
                id: 'semantic-similarity',
                title: 'Semantic Similarity',
                content: `Measuring meaning similarity.

### Approaches
* Cosine similarity of embeddings
* Sentence transformers
* Cross-encoder for higher accuracy

### Applications
* Duplicate detection
* Semantic search
* Paraphrase identification

### Sentence Embeddings
* Mean pooling
* [CLS] token
* Contrastive learning (SimCSE)`,
                resources: [
                    { title: "Sentence-BERT", url: "https://arxiv.org/abs/1908.10084" }
                ],
                type: 'reading'
            },
            {
                id: 'llm-applications',
                title: 'LLM Applications',
                content: `Practical uses of large language models.

### Chat and Dialogue
* ChatGPT, Claude, Gemini
* Multi-turn conversation

### Code Generation
* Copilot, Codex
* Natural language to code

### Agents
* Tool use and function calling
* Multi-step reasoning
* Autonomous task completion`,
                resources: [
                    { title: "Toolformer: Language Models Can Teach Themselves to Use Tools", url: "https://arxiv.org/abs/2302.04761" }
                ],
                type: 'reading'
            }
        ]
    },

    // ============================================
    // COURSE 6: COMPUTER VISION (12 lessons)
    // ============================================
    {
        id: 'computer-vision',
        title: 'Computer Vision',
        description: 'Teaching machines to see: from image classification to 3D understanding.',
        level: 'Advanced',
        duration: '8 hours',
        lessons: [
            {
                id: 'cv-intro',
                title: 'Introduction to Computer Vision',
                content: `Enabling machines to interpret visual information.

### Core Tasks
* Image classification
* Object detection
* Semantic segmentation
* Instance segmentation

### Challenges
* Viewpoint variation
* Scale variation
* Occlusion
* Illumination changes`,
                resources: [
                    { title: "CS231n: Deep Learning for Computer Vision", url: "http://cs231n.stanford.edu/" }
                ],
                type: 'reading'
            },
            {
                id: 'image-classification',
                title: 'Image Classification',
                content: `Categorizing images into classes.

### Pipeline
* Input image → CNN → Class probabilities

### Datasets
* MNIST: Handwritten digits
* CIFAR-10/100: Small natural images
* ImageNet: 1000 classes, 1M+ images

### Data Augmentation
* Random crops, flips
* Color jittering
* Cutout, Mixup, CutMix`,
                resources: [
                    { title: "ImageNet Classification (Krizhevsky)", url: "https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks.pdf" }
                ],
                type: 'reading'
            },
            {
                id: 'object-detection',
                title: 'Object Detection',
                content: `Localizing and classifying objects.

### Two-Stage Detectors
* R-CNN, Fast R-CNN, Faster R-CNN
* Region proposal + classification

### One-Stage Detectors
* YOLO (You Only Look Once)
* SSD (Single Shot Detector)
* Faster but sometimes less accurate

### Modern: DETR
* Transformer-based
* End-to-end training`,
                resources: [
                    { title: "You Only Look Once (YOLO)", url: "https://arxiv.org/abs/1506.02640" },
                    { title: "DETR Paper", url: "https://arxiv.org/abs/2005.12872" }
                ],
                type: 'reading'
            },
            {
                id: 'segmentation',
                title: 'Image Segmentation',
                content: `Pixel-level understanding.

### Semantic Segmentation
* Classify each pixel
* FCN, U-Net, DeepLab

### Instance Segmentation
* Detect + segment each instance
* Mask R-CNN

### Panoptic Segmentation
* Combining semantic and instance
* Things + stuff`,
                resources: [
                    { title: "U-Net: Convolutional Networks for Biomedical Image Segmentation", url: "https://arxiv.org/abs/1505.04597" }
                ],
                type: 'reading'
            },
            {
                id: 'face-recognition',
                title: 'Face Recognition',
                content: `Identifying individuals from faces.

### Pipeline
* Face detection
* Face alignment
* Feature extraction
* Matching

### Architectures
* FaceNet: Triplet loss
* ArcFace: Angular margin
* Deep face embeddings

### Challenges
* Age variation
* Pose variation
* Adversarial attacks`,
                resources: [
                    { title: "FaceNet Paper", url: "https://arxiv.org/abs/1503.03832" }
                ],
                type: 'reading'
            },
            {
                id: 'pose-estimation',
                title: 'Pose Estimation',
                content: `Detecting human body positions.

### Types
* 2D pose: Keypoints in image
* 3D pose: 3D skeleton

### Approaches
* Top-down: Detect person, then keypoints
* Bottom-up: Detect all keypoints, then group

### Applications
* Action recognition
* Sports analytics
* AR/VR`,
                resources: [
                    { title: "OpenPose Paper", url: "https://arxiv.org/abs/1812.08008" }
                ],
                type: 'reading'
            },
            {
                id: 'image-generation',
                title: 'Image Generation',
                content: `Creating realistic images.

### GANs
* Generator vs Discriminator
* Adversarial training

### Diffusion Models
* Add noise, then reverse
* State-of-the-art quality

### Applications
* Art generation
* Data augmentation
* Inpainting, super-resolution`,
                resources: [
                    { title: "Generative Adversarial Networks", url: "https://arxiv.org/abs/1406.2661" }
                ],
                type: 'reading'
            },
            {
                id: 'vision-transformers',
                title: 'Vision Transformers (ViT)',
                content: `Transformers for images.

### ViT Architecture
* Split image into patches
* Flatten and embed patches
* Transformer encoder

### Advantages
* Scales better with data
* Global receptive field

### Variants
* DeiT: Data-efficient training
* Swin Transformer: Hierarchical
* BEiT: BERT-style pre-training`,
                resources: [
                    { title: "An Image is Worth 16x16 Words", url: "https://arxiv.org/abs/2010.11929" }
                ],
                type: 'reading'
            },
            {
                id: 'video-understanding',
                title: 'Video Understanding',
                content: `Temporal visual analysis.

### Tasks
* Action recognition
* Video classification
* Temporal action localization

### Approaches
* 3D CNNs (C3D, I3D)
* Two-stream networks
* Video transformers (TimeSformer)

### Challenges
* Computational cost
* Long-range temporal dependencies`,
                resources: [
                    { title: "I3D Paper", url: "https://arxiv.org/abs/1705.07750" }
                ],
                type: 'reading'
            },
            {
                id: 'ocr',
                title: 'OCR and Document AI',
                content: `Reading text in images.

### Pipeline
* Text detection
* Text recognition
* End-to-end systems

### Architectures
* CRNN: CNN + RNN
* Attention-based
* Transformer OCR

### Applications
* Document digitization
* Receipt scanning
* License plate reading`,
                resources: [
                    { title: "An End-to-End Trainable Neural Network for Image-based Sequence Recognition", url: "https://arxiv.org/abs/1507.05717" }
                ],
                type: 'reading'
            },
            {
                id: 'multimodal-vision',
                title: 'Multimodal Vision-Language',
                content: `Combining vision and language.

### Tasks
* Image captioning
* Visual question answering
* Image-text retrieval

### CLIP
* Contrastive learning
* Image-text pairs
* Zero-shot classification

### GPT-4V, Gemini
* Multimodal large models
* Visual reasoning`,
                resources: [
                    { title: "CLIP Paper", url: "https://arxiv.org/abs/2103.00020" }
                ],
                type: 'reading'
            },
            {
                id: 'cv-deployment',
                title: 'Deploying CV Models',
                content: `From research to production.

### Model Optimization
* Quantization (INT8, FP16)
* Pruning
* Knowledge distillation

### Inference Frameworks
* TensorRT, ONNX Runtime
* OpenVINO, Core ML

### Edge Deployment
* Mobile devices
* Embedded systems
* Latency requirements`,
                resources: [
                    { title: "TensorRT Documentation", url: "https://developer.nvidia.com/tensorrt" }
                ],
                type: 'reading'
            }
        ]
    },

    // ============================================
    // COURSE 7: REINFORCEMENT LEARNING (12 lessons)
    // ============================================
    {
        id: 'reinforcement-learning',
        title: 'Reinforcement Learning',
        description: 'Learning through interaction: from bandits to AlphaGo.',
        level: 'Expert',
        duration: '10 hours',
        lessons: [
            {
                id: 'rl-intro',
                title: 'Introduction to RL',
                content: `Learning from rewards.

### RL Framework
* Agent interacts with environment
* Takes actions, receives rewards
* Goal: Maximize cumulative reward

### Key Concepts
* State, action, reward
* Policy: State → Action
* Value function: Expected return
* Model: Environment dynamics`,
                resources: [
                    { title: "Reinforcement Learning: An Introduction (Sutton & Barto)", url: "http://incompleteideas.net/book/the-book-2nd.html" }
                ],
                type: 'reading'
            },
            {
                id: 'mdp',
                title: 'Markov Decision Processes',
                content: `Mathematical framework for RL.

### Components
* States S, Actions A
* Transition: P(s'|s,a)
* Reward: R(s,a,s')
* Discount factor γ

### Markov Property
* Future depends only on current state
* History is irrelevant

### Objective
* Maximize E[Σγᵗrₜ]`,
                resources: [
                    { title: "MDPs (Puterman)", url: "https://www.wiley.com/en-us/Markov+Decision+Processes%3A+Discrete+Stochastic+Dynamic+Programming-p-9780471727828" }
                ],
                type: 'reading'
            },
            {
                id: 'dynamic-programming',
                title: 'Dynamic Programming',
                content: `Solving MDPs with known models.

### Policy Evaluation
* Compute V^π for given policy
* Bellman equation

### Policy Improvement
* Make policy greedy w.r.t. value
* Guaranteed improvement

### Policy Iteration
* Evaluate → Improve → Repeat

### Value Iteration
* Combine evaluation and improvement`,
                resources: [
                    { title: "Dynamic Programming (Bellman)", url: "https://press.princeton.edu/books/paperback/9780691146683/dynamic-programming" }
                ],
                type: 'reading'
            },
            {
                id: 'q-learning',
                title: 'Q-Learning',
                content: `Model-free temporal difference learning.

### Q-Function
* Q(s,a): Expected return from (s,a)
* Optimal: Q*(s,a)

### Update Rule
* Q(s,a) ← Q(s,a) + α[r + γ max Q(s',a') - Q(s,a)]

### Properties
* Off-policy learning
* Converges to optimal Q
* Exploration vs exploitation`,
                resources: [
                    { title: "Q-Learning Paper (Watkins)", url: "https://link.springer.com/article/10.1007/BF00992698" }
                ],
                type: 'reading'
            },
            {
                id: 'deep-q-networks',
                title: 'Deep Q-Networks (DQN)',
                content: `Q-learning with neural networks.

### Key Innovations
* Neural network approximates Q
* Experience replay buffer
* Target network (stability)

### Atari Games
* Raw pixels as input
* Superhuman performance

### Extensions
* Double DQN
* Dueling DQN
* Prioritized replay`,
                resources: [
                    { title: "Playing Atari with Deep RL", url: "https://arxiv.org/abs/1312.5602" }
                ],
                type: 'reading'
            },
            {
                id: 'policy-gradients',
                title: 'Policy Gradient Methods',
                content: `Directly optimizing policies.

### REINFORCE
* ∇J = E[∇log π(a|s) R]
* Monte Carlo sampling

### Baseline
* Reduce variance with V(s)
* Advantage: A(s,a) = Q(s,a) - V(s)

### Actor-Critic
* Actor: Policy network
* Critic: Value network
* Lower variance than REINFORCE`,
                resources: [
                    { title: "Policy Gradient Methods for RL", url: "https://papers.nips.cc/paper/1999/file/464d828b85b0bed98e80ade0a5c43b0f-Paper.pdf" }
                ],
                type: 'reading'
            },
            {
                id: 'ppo',
                title: 'Proximal Policy Optimization',
                content: `Stable policy gradient learning.

### Trust Region
* Don't change policy too much
* Clipped objective function

### PPO-Clip
* Clip ratio r_t = π_new/π_old
* min(r_t A, clip(r_t, 1-ε, 1+ε) A)

### Advantages
* Simple to implement
* Stable training
* Good sample efficiency`,
                resources: [
                    { title: "PPO Paper", url: "https://arxiv.org/abs/1707.06347" }
                ],
                type: 'reading'
            },
            {
                id: 'model-based-rl',
                title: 'Model-Based RL',
                content: `Learning environment dynamics.

### Approach
* Learn transition model
* Plan using learned model

### Advantages
* Sample efficient
* Transfer to new tasks

### Challenges
* Model errors compound
* Needs accurate dynamics

### Methods
* Dyna, MBPO
* World models`,
                resources: [
                    { title: "World Models Paper", url: "https://arxiv.org/abs/1803.10122" }
                ],
                type: 'reading'
            },
            {
                id: 'multi-agent-rl',
                title: 'Multi-Agent RL',
                content: `Multiple agents learning together.

### Settings
* Cooperative: Shared goal
* Competitive: Conflicting goals
* Mixed: Complex dynamics

### Challenges
* Non-stationarity
* Scalability
* Credit assignment

### Applications
* Games (StarCraft, Dota)
* Autonomous driving
* Robot swarms`,
                resources: [
                    { title: "Multi-Agent RL Survey", url: "https://arxiv.org/abs/1911.10635" }
                ],
                type: 'reading'
            },
            {
                id: 'alphago',
                title: 'AlphaGo and AlphaZero',
                content: `RL for game mastery.

### AlphaGo
* Monte Carlo tree search
* Value and policy networks
* Trained on human games + self-play

### AlphaZero
* Self-play only (no human data)
* MCTS + neural network
* Mastered Go, Chess, Shogi

### Key Insight
* Search + learned evaluation`,
                resources: [
                    { title: "Mastering the Game of Go", url: "https://www.nature.com/articles/nature16961" },
                    { title: "AlphaZero Paper", url: "https://arxiv.org/abs/1712.01815" }
                ],
                type: 'reading'
            },
            {
                id: 'rlhf',
                title: 'RLHF: RL from Human Feedback',
                content: `Aligning AI with human preferences.

### Process
1. Collect human comparisons
2. Train reward model
3. Optimize policy with PPO

### Applications
* ChatGPT, Claude
* InstructGPT

### Challenges
* Reward hacking
* Scalable oversight
* Preference modeling`,
                resources: [
                    { title: "Training language models to follow instructions with human feedback", url: "https://arxiv.org/abs/2203.02155" }
                ],
                type: 'reading'
            },
            {
                id: 'rl-applications',
                title: 'RL Applications',
                content: `Real-world reinforcement learning.

### Robotics
* Manipulation, locomotion
* Sim-to-real transfer

### Games
* Atari, Go, StarCraft, Dota

### Industry
* Recommendation systems
* Data center cooling
* Chip design

### Challenges
* Safety constraints
* Sample efficiency
* Reward specification`,
                resources: [
                    { title: "RL for Real-World Robotics", url: "https://arxiv.org/abs/1812.03201" }
                ],
                type: 'reading'
            }
        ]
    },

    // ============================================
    // COURSE 8: GENERATIVE AI (15 lessons)
    // ============================================
    {
        id: 'generative-ai',
        title: 'Generative AI & LLMs',
        description: 'Creating content: from GANs to GPT-4 and diffusion models.',
        level: 'Expert',
        duration: '12 hours',
        lessons: [
            {
                id: 'genai-intro',
                title: 'Introduction to Generative AI',
                content: `AI that creates new content.

### Types of Generative Models
* Autoregressive (GPT, PixelCNN)
* Variational (VAE)
* Flow-based
* Adversarial (GAN)
* Diffusion

### Applications
* Text, images, audio, video
* Code generation
* Drug discovery
* Creative tools`,
                resources: [
                    { title: "Generative Models (OpenAI Blog)", url: "https://openai.com/blog/generative-models/" }
                ],
                type: 'reading'
            },
            {
                id: 'gans',
                title: 'Generative Adversarial Networks',
                content: `Learning through competition.

### Architecture
* Generator: Noise → Fake data
* Discriminator: Real vs fake

### Training
* Minimax game
* Generator minimizes, discriminator maximizes
* Nash equilibrium

### Challenges
* Mode collapse
* Training instability
* Evaluation difficulty`,
                resources: [
                    { title: "GAN Paper (Goodfellow)", url: "https://arxiv.org/abs/1406.2661" }
                ],
                type: 'reading'
            },
            {
                id: 'gan-variants',
                title: 'GAN Variants',
                content: `Improving and extending GANs.

### Conditional GAN (cGAN)
* Control generation with labels

### Progressive GAN
* Grow resolution during training
* High-quality faces

### StyleGAN
* Style-based generator
* Disentangled latent space
* State-of-the-art faces

### CycleGAN
* Unpaired image-to-image translation`,
                resources: [
                    { title: "StyleGAN Paper", url: "https://arxiv.org/abs/1812.04948" }
                ],
                type: 'reading'
            },
            {
                id: 'vaes',
                title: 'Variational Autoencoders',
                content: `Probabilistic generative models.

### Architecture
* Encoder: x → μ, σ (latent distribution)
* Reparameterization trick
* Decoder: z → x̂

### Loss
* Reconstruction + KL divergence
* ELBO (Evidence Lower Bound)

### Properties
* Smooth latent space
* Interpolation possible
* Often blurry outputs`,
                resources: [
                    { title: "VAE Paper", url: "https://arxiv.org/abs/1312.6114" }
                ],
                type: 'reading'
            },
            {
                id: 'diffusion-models',
                title: 'Diffusion Models',
                content: `Denoising for generation.

### Forward Process
* Gradually add Gaussian noise
* x_t = √(α_t)x_{t-1} + √(1-α_t)ε

### Reverse Process
* Learn to denoise
* Neural network predicts noise

### DDPM, DDIM
* Denoising Diffusion Probabilistic Models
* Faster sampling with DDIM

### Quality
* State-of-the-art image quality
* Slow sampling (many steps)`,
                resources: [
                    { title: "Denoising Diffusion Probabilistic Models", url: "https://arxiv.org/abs/2006.11239" }
                ],
                type: 'reading'
            },
            {
                id: 'stable-diffusion',
                title: 'Stable Diffusion & Latent Diffusion',
                content: `Efficient diffusion in latent space.

### Key Insight
* Compress to latent space first
* Diffuse in lower-dimensional space

### Components
* VAE encoder/decoder
* U-Net denoiser
* Text encoder (CLIP)

### Control
* Text conditioning
* ControlNet for structure
* Image-to-image`,
                resources: [
                    { title: "High-Resolution Image Synthesis with Latent Diffusion Models", url: "https://arxiv.org/abs/2112.10752" }
                ],
                type: 'reading'
            },
            {
                id: 'llm-architecture',
                title: 'LLM Architecture Deep Dive',
                content: `Inside large language models.

### Decoder-Only Transformer
* Causal (left-to-right) attention
* Billions of parameters

### Scaling Laws
* Loss decreases predictably with compute
* Chinchilla: Optimal compute allocation

### Efficiency
* FlashAttention
* Mixture of Experts (MoE)
* Sparse attention patterns`,
                resources: [
                    { title: "Scaling Laws for Neural Language Models", url: "https://arxiv.org/abs/2001.08361" }
                ],
                type: 'reading'
            },
            {
                id: 'llm-training',
                title: 'Training Large Language Models',
                content: `How LLMs are created.

### Pre-training
* Next token prediction
* Massive web data
* Months of compute

### Instruction Tuning
* Human-written instructions
* Improves helpfulness

### RLHF
* Human preference data
* Reward modeling
* PPO optimization`,
                resources: [
                    { title: "InstructGPT Paper", url: "https://arxiv.org/abs/2203.02155" }
                ],
                type: 'reading'
            },
            {
                id: 'prompt-engineering',
                title: 'Prompt Engineering',
                content: `Effective LLM communication.

### Techniques
* Zero-shot: Direct instruction
* Few-shot: Examples in prompt
* Chain-of-thought: Step-by-step reasoning
* ReAct: Reasoning + Acting

### Best Practices
* Be specific and clear
* Provide context
* Use structured formats
* Iterate and refine`,
                resources: [
                    { title: "Chain-of-Thought Prompting", url: "https://arxiv.org/abs/2201.11903" }
                ],
                type: 'reading'
            },
            {
                id: 'rag',
                title: 'Retrieval-Augmented Generation',
                content: `Grounding LLMs with external knowledge.

### RAG Pipeline
1. Query → Retrieve relevant docs
2. Augment prompt with context
3. Generate informed response

### Components
* Vector database
* Embedding model
* Retriever
* LLM

### Benefits
* Reduces hallucination
* Up-to-date knowledge
* Domain-specific`,
                resources: [
                    { title: "Retrieval-Augmented Generation Paper", url: "https://arxiv.org/abs/2005.11401" }
                ],
                type: 'reading'
            },
            {
                id: 'fine-tuning-llms',
                title: 'Fine-Tuning LLMs',
                content: `Adapting LLMs to specific tasks.

### Full Fine-Tuning
* Update all parameters
* Expensive, risk of forgetting

### Parameter-Efficient (PEFT)
* LoRA: Low-rank adapters
* Prefix tuning
* Adapters

### When to Fine-tune
* Specific domain
* Unique format/style
* Private data`,
                resources: [
                    { title: "LoRA Paper", url: "https://arxiv.org/abs/2106.09685" }
                ],
                type: 'reading'
            },
            {
                id: 'ai-agents',
                title: 'AI Agents and Tool Use',
                content: `LLMs that take actions.

### Function Calling
* LLM decides when to call tools
* Structured output for APIs

### Agent Frameworks
* LangChain, AutoGPT
* Plan → Execute → Observe → Repeat

### Capabilities
* Web search
* Code execution
* File operations
* API calls`,
                resources: [
                    { title: "ReAct: Synergizing Reasoning and Acting", url: "https://arxiv.org/abs/2210.03629" }
                ],
                type: 'reading'
            },
            {
                id: 'audio-generation',
                title: 'Audio and Speech Generation',
                content: `AI-generated audio content.

### Text-to-Speech
* Tacotron, WaveNet
* Neural vocoders

### Music Generation
* MusicLM, Suno
* Jukebox (OpenAI)

### Voice Cloning
* Few-shot voice synthesis
* Ethical concerns`,
                resources: [
                    { title: "WaveNet Paper", url: "https://arxiv.org/abs/1609.03499" }
                ],
                type: 'reading'
            },
            {
                id: 'video-generation',
                title: 'Video Generation',
                content: `Creating moving images.

### Approaches
* Extend image diffusion temporally
* Autoregressive video
* 3D-aware generation

### Models
* Sora, Runway Gen-2
* Stable Video Diffusion

### Challenges
* Temporal consistency
* Long videos
* Physics understanding`,
                resources: [
                    { title: "Make-A-Video Paper", url: "https://arxiv.org/abs/2209.14792" }
                ],
                type: 'reading'
            },
            {
                id: 'genai-ethics',
                title: 'Ethics of Generative AI',
                content: `Responsible creation.

### Concerns
* Deepfakes and misinformation
* Copyright and training data
* Job displacement
* Environmental cost

### Mitigations
* Watermarking
* Content policies
* Consent and attribution
* Transparency`,
                resources: [
                    { title: "On the Dangers of Stochastic Parrots", url: "https://dl.acm.org/doi/10.1145/3442188.3445922" }
                ],
                type: 'reading'
            }
        ]
    },

    // ============================================
    // COURSE 9: AI ETHICS (10 lessons)
    // ============================================
    {
        id: 'ai-ethics',
        title: 'AI Ethics & Responsibility',
        description: 'Building fair, safe, and beneficial AI systems.',
        level: 'All Levels',
        duration: '6 hours',
        lessons: [
            {
                id: 'ethics-intro',
                title: 'Why AI Ethics Matters',
                content: `The importance of responsible AI.

### AI's Impact
* Decisions affecting lives
* Scale of deployment
* Irreversible consequences

### Key Questions
* Who benefits?
* Who is harmed?
* Who decides?
* Who is accountable?`,
                resources: [
                    { title: "Ethics of Artificial Intelligence and Robotics (Stanford)", url: "https://plato.stanford.edu/entries/ethics-ai/" }
                ],
                type: 'reading'
            },
            {
                id: 'bias-fairness',
                title: 'Bias and Fairness',
                content: `Ensuring equitable AI systems.

### Sources of Bias
* Data: Historical inequities
* Algorithmic: Model design choices
* Societal: Deployment context

### Fairness Definitions
* Individual fairness
* Group fairness (demographic parity)
* Equal opportunity
* Calibration

### Trade-offs
* Different fairness metrics can conflict`,
                resources: [
                    { title: "Fairness and Machine Learning Book", url: "https://fairmlbook.org/" }
                ],
                type: 'reading'
            },
            {
                id: 'transparency',
                title: 'Transparency and Explainability',
                content: `Understanding AI decisions.

### Why It Matters
* Trust and adoption
* Debugging and improvement
* Legal requirements (GDPR)

### Explainability Methods
* LIME: Local interpretable explanations
* SHAP: Shapley values
* Attention visualization
* Concept-based explanations

### Trade-offs
* Accuracy vs interpretability`,
                resources: [
                    { title: "Interpretable Machine Learning Book", url: "https://christophm.github.io/interpretable-ml-book/" }
                ],
                type: 'reading'
            },
            {
                id: 'privacy',
                title: 'Privacy in AI',
                content: `Protecting personal data.

### Privacy Risks
* Training data memorization
* Model inversion attacks
* Membership inference

### Solutions
* Differential privacy
* Federated learning
* Secure aggregation
* Data minimization

### Regulations
* GDPR, CCPA
* AI-specific laws`,
                resources: [
                    { title: "The Algorithmic Foundations of Differential Privacy", url: "https://www.cis.upenn.edu/~aaroth/Papers/privacybook.pdf" }
                ],
                type: 'reading'
            },
            {
                id: 'ai-safety',
                title: 'AI Safety',
                content: `Preventing AI harm.

### Current Risks
* Misuse (deepfakes, weapons)
* Accidents (self-driving, medical)
* Unintended optimization

### Long-term Concerns
* Alignment problem
* Control problem
* Existential risk

### Safety Research
* Robustness
* Interpretability
* Value alignment`,
                resources: [
                    { title: "Concrete Problems in AI Safety", url: "https://arxiv.org/abs/1606.06565" }
                ],
                type: 'reading'
            },
            {
                id: 'accountability',
                title: 'Accountability and Governance',
                content: `Who is responsible for AI?

### Stakeholders
* Developers
* Deployers
* Users
* Regulators

### Governance Tools
* Impact assessments
* Audits and testing
* Documentation (Model Cards)
* Incident reporting

### Regulatory Landscape
* EU AI Act
* US AI guidelines
* Global coordination`,
                resources: [
                    { title: "Model Cards for Model Reporting", url: "https://arxiv.org/abs/1810.03993" }
                ],
                type: 'reading'
            },
            {
                id: 'environmental-impact',
                title: 'Environmental Impact of AI',
                content: `The carbon cost of intelligence.

### Energy Consumption
* Training large models
* Inference at scale
* Data center power

### Mitigation
* Efficient architectures
* Green energy
* Model compression
* Reuse and fine-tuning

### Reporting
* Carbon footprint tracking
* Compute disclosure`,
                resources: [
                    { title: "Energy and Policy Considerations for Deep Learning in NLP", url: "https://arxiv.org/abs/1906.02243" }
                ],
                type: 'reading'
            },
            {
                id: 'labor-ai',
                title: 'AI and Labor',
                content: `Workforce implications.

### Automation Impact
* Task displacement
* Job transformation
* New job creation

### Hidden Labor
* Data labeling
* Content moderation
* Human-in-the-loop

### Fair AI Labor
* Fair wages
* Safe working conditions
* Worker agency`,
                resources: [
                    { title: "Ghost Work (Gray & Suri)", url: "https://www.amazon.com/Ghost-Work-Silicon-Valley-Building/dp/1328566242" }
                ],
                type: 'reading'
            },
            {
                id: 'ai-weapons',
                title: 'Autonomous Weapons',
                content: `AI in military contexts.

### Categories
* Lethal autonomous weapons
* Surveillance systems
* Information warfare

### Concerns
* Accountability gaps
* Lowering threshold for conflict
* Proliferation

### International Efforts
* UN discussions
* NGO activism
* Research ethics`,
                resources: [
                    { title: "Campaign to Stop Killer Robots", url: "https://www.stopkillerrobots.org/" }
                ],
                type: 'reading'
            },
            {
                id: 'building-ethical-ai',
                title: 'Building Ethical AI in Practice',
                content: `From principles to practice.

### Ethical AI Lifecycle
* Problem formulation
* Data collection ethics
* Model development
* Deployment decisions
* Monitoring

### Tools
* Fairness toolkits (Fairlearn, AI Fairness 360)
* Documentation templates
* Red teaming

### Culture
* Diverse teams
* Ethics training
* Speak-up culture`,
                resources: [
                    { title: "Responsible AI Practices (Google)", url: "https://ai.google/responsibility/responsible-ai-practices/" }
                ],
                type: 'reading'
            }
        ]
    }
];

