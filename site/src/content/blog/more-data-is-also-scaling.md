---
title: "More data is also scaling"
seoTitle: "More data is also scaling | ML scaling laws"
date: "2026-12-01"
slug: more-data-is-also-scaling
description: "How data and model size trade off in mature machine learning systems, when less data speeds up experiments, and how to measure the difference."
category: "Machine learning"
featuredImage: "/images/scaling-learning-curves.svg"
socialImage:
  path: "/images/more-data-is-also-scaling-social.png"
  alt: "More data is also scaling, an essay by Yu Liu, with two illustrative learning curves crossing."
---

Imagine testing a larger ranking model on a short slice of training data. It beats the baseline by a wide margin. Give both models a much longer run and the gap nearly disappears. Which result should you plan around?

I think the answer starts with taking scaling laws literally. Model size and training data are both variables. In a mature system with a steady stream of useful examples, training on more of them can be a better use of the budget than adding capacity. It can also help answer a question a short experiment leaves open. Does the new model learn faster, or does it reach a level of quality the baseline cannot?

## The data side of scaling laws

Banko and Brill showed in 2001 that simple learners kept improving as they trained on more text, and that their relative rankings changed with corpus size. Halevy, Norvig, and Pereira later made a broader case for the value of data. Hestness and colleagues found power-law learning curves across several deep learning tasks, with the model sizes needed for their experiments growing sublinearly with dataset size.

Kaplan and colleagues fitted language-model loss as a function of parameters, data, and compute. Their compute-optimal allocation favored increasing model size faster than dataset size as the budget grew. Hoffmann and colleagues found that parameters and training tokens should grow at roughly the same rate in their setting. Their 70B-parameter Chinchilla outperformed 280B-parameter Gopher at similar training compute, using roughly four times as much data.

Ardalani and colleagues found diminishing returns from parameter scaling in the click-through-rate models they studied, with room for improvement from more data. Across these studies, the useful question is how to allocate the next increment of compute. The answer depends on what you train and how you train it.

## A head start and a lower floor

A simple way to think about an empirical learning curve is <math><mrow><mi>L</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>≈</mo><mi>f</mi><mo>+</mo><mi>a</mi><mo>·</mo><msup><mi>n</mi><mrow><mo>−</mo><mi>β</mi></mrow></msup></mrow></math>, where <var>n</var> is the number of training examples. The fitted floor <var>f</var> is the loss the curve approaches in this setting. The coefficient <var>a</var> determines how far up the curve a model starts, and β controls how fast it falls.

If two models share the same exponent for the range we are studying, the gap between their curves has two parts.

<div class="article-equation">
  <math display="block">
    <mrow>
      <msub><mi>L</mi><mi>A</mi></msub><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo>
      <mo>−</mo>
      <msub><mi>L</mi><mi>B</mi></msub><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo>
      <mo>≈</mo>
      <mrow><mo>(</mo><msub><mi>f</mi><mi>A</mi></msub><mo>−</mo><msub><mi>f</mi><mi>B</mi></msub><mo>)</mo></mrow>
      <mo>+</mo>
      <mrow><mo>(</mo><msub><mi>a</mi><mi>A</mi></msub><mo>−</mo><msub><mi>a</mi><mi>B</mi></msub><mo>)</mo></mrow>
      <mo>·</mo><msup><mi>n</mi><mrow><mo>−</mo><mi>β</mi></mrow></msup>
    </mrow>
  </math>
</div>

- **A head start.** A model may extract useful signal from fewer examples. If that is the only difference, its lead shrinks as both models see more data.
- **A lower floor.** A better representation or access to genuinely new information can change the quality a model can reach. A fitted floor is conditional on the task, inputs, and training setup.

<figure class="article-figure">
  <img src="/images/scaling-learning-curves.svg" width="547" height="324" loading="lazy" alt="Plot of two hypothetical gains over a baseline. The head-start curve falls with more examples. The lower-floor gain stays level and becomes larger than the head start." />
  <figcaption>Illustrative curves. The head start gives the larger early gain. With more examples, the model with a lower loss floor can pull ahead.</figcaption>
</figure>

This is a useful model to test. It is possible for the fitted slope to change, too. A short run can establish where each model sits today. A longer curve gives you a better shot at seeing why.

There is a related way to think about the budget. Suppose loss is the sum of a model-size term that decays as <math><msup><mi>N</mi><mrow><mo>−</mo><mi>α</mi></mrow></msup></math> and a data term that decays as <math><msup><mi>D</mi><mrow><mo>−</mo><mi>β</mi></mrow></msup></math>. If training compute is proportional to <math><mrow><mi>N</mi><mo>·</mo><mi>D</mi></mrow></math>, optimizing loss at fixed compute gives <math><mrow><mi>N</mi><mo>∝</mo><msup><mi>D</mi><mrow><mi>β</mi><mo>/</mo><mi>α</mi></mrow></msup></mrow></math> along the compute-optimal curve. That result follows from the assumptions of the toy model. It gives you a reason to measure both slopes before importing a scaling ratio from another system.

<figure class="article-figure">
  <img src="/images/scaling-model-size.svg" width="547" height="324" loading="lazy" alt="Log-log plot of compute-optimal model size against training data for three hypothetical exponent ratios. The lines rise at different rates from a common reference point." />
  <figcaption>Illustrative compute-optimal paths as the budget grows. Ten times as much training data goes with about 3.2 times as many parameters when the exponent ratio is 0.5, ten times when it is 1, and about 32 times when it is 1.5.</figcaption>
</figure>

## How a short experiment fools you

In a continuously trained recommender, examples can arrive in time order, and you often care about performance on later traffic. The public engineering account by Anil and colleagues describes the challenges of running models in that setting. Nakkiran and colleagues offer a useful conceptual comparison between learning from a stream of fresh examples and training on a fixed dataset in *The Deep Bootstrap Framework*.

I look for four ways an early result can mislead.

1. **A head start that expires.** If one candidate gets more optimizer updates per example or reaches its effective learning rate sooner, it can win early. Plot quality against both examples seen and compute spent to understand the trade-off.
2. **A weak baseline.** A baseline that is still warming up sets an easy bar. Ferrari Dacrema and colleagues found that six of seven reproducible neural recommendation approaches in their study could be outperformed by simpler methods.
3. **A training recipe doing the work of an architecture.** Changing the optimizer, schedule, or regularization at the same time makes attribution hard. Wightman and colleagues showed how far an unchanged ResNet-50 could improve with a modern training procedure.
4. **The same information counted twice.** Imagine two encoders that read nearly identical histories. Adding the second path may increase cost while adding very little signal. Test which inputs the model actually relies on, and check whether their freshness changes the result.

Downsampling is useful for debugging and testing ideas quickly. It also changes the comparison. In the toy curve above, reducing the sample tenfold multiplies the head-start term by <math><msup><mn>10</mn><mi>β</mi></msup></math>. For <math><mrow><mi>β</mi><mo>=</mo><mn>0.1</mn></mrow></math>, that is about 1.26×. For <math><mrow><mi>β</mi><mo>=</mo><mn>0.35</mn></mrow></math>, it is about 2.24×. The floor term in that model stays fixed. In a real study, downsampling can also change the mix of rare examples or the number of updates before a scheduled learning-rate change. If you downsample evaluation as well, a small quality difference may be harder to distinguish from noise.

<figure class="article-figure">
  <img src="/images/scaling-downsampling.svg" width="547" height="324" loading="lazy" alt="Plot of head-start inflation against the share of training data retained. At 10 percent retention, the two illustrative curves show about 1.26 and 2.24 times the full-data advantage." />
  <figcaption>Reducing the training set inflates the head-start term in this toy model. The dots mark the effect when the experiment uses 10% of the data. Both curves return to 1× at full data.</figcaption>
</figure>

## Training cost and serving cost

Buying more training data can mean paying for collection, processing, storage, and backfills. The benefit is that a fixed-size model can learn from it without requiring more computation on every request. Model changes that raise per-request compute or memory use carry those costs for as long as the model serves traffic.

That is why I like comparing two uses of the same budget. Train the current model on more useful data, then compare it with a larger model trained under the same budget. Measure both at a realistic training horizon and include serving cost. Chinchilla is a public example of why this can matter. Its smaller model delivered better results at similar training compute and was cheaper to serve and fine-tune than its larger comparison model.

### When less data speeds up iteration

Sometimes I’d choose a shorter training window, even if keeping the same model quality means serving a more expensive model. The strongest reason is faster iteration. Keeping logs for longer and processing older examples on every run can lengthen the experiment cycle while adding little measurable signal. A longer retention window also gives the team more data to maintain and more work when records need to be deleted. Even teams training at very large scale sometimes trim their datasets. I’d test shorter windows against the current one on the same evaluation slices and compare model quality, training and serving costs, experiment turnaround, and the day-to-day work of maintaining the data. Paying more to serve a model can be worthwhile if it gives the team enough room to test better ideas faster.

## What changes with sequence models?

Many click-prediction models combine sparse embeddings with dense components. A click gives a noisy supervision signal, and new examples arrive continuously. Language models typically learn to predict tokens across a corpus, and their dense capacity can matter in different ways. Even within one domain, architecture rankings can flip as data grows. Dosovitskiy and colleagues showed how larger pretraining datasets improved the relative standing of Vision Transformers against convolutional models.

Recommenders can also turn longer histories into useful inputs. Pi and colleagues showed how retrieving relevant behavior first can make much longer histories tractable. Zhai and colleagues recast recommendation as sequential transduction and reported empirical scaling with training compute in their setting. Both papers make the cost of reading a history part of the model design.

A hybrid model’s training cost depends on how its components grow. If the sequence encoder takes a larger share, the cost of processing longer histories matters more. I would test that hypothesis directly. I would vary the number of examples and the history length separately, then see whether each improves the quality that survives a longer run. Longer histories are valuable when they supply useful context, and doubling the history can quadruple the attention work for full pairwise attention.

## What I would check before calling a win

1. Compare models on the same data pool and evaluation windows after the initial training transients, especially when the measured effect is small.
2. Match the training recipe where possible and tune the baseline competently. Record the examples, optimizer steps, and compute each model receives.
3. Rerun promising short or downsampled experiments at a scale that resembles the intended deployment.
4. Spend an equivalent budget on more useful data for the baseline and account for serving cost in both cases.
5. Separate changes that add information from changes that process existing inputs differently. Measure their effects as examples and history length grow.

## References

- Banko and Brill (2001). [Scaling to Very Very Large Corpora for Natural Language Disambiguation](https://aclanthology.org/P01-1005/).
- Halevy, Norvig, and Pereira (2009). [The Unreasonable Effectiveness of Data](https://ieeexplore.ieee.org/document/4804817/).
- Hestness et al. (2017). [Deep Learning Scaling is Predictable, Empirically](https://arxiv.org/abs/1712.00409).
- Ferrari Dacrema, Cremonesi, and Jannach (2019). [Are We Really Making Much Progress? A Worrying Analysis of Recent Neural Recommendation Approaches](https://arxiv.org/abs/1907.06902).
- Kaplan et al. (2020). [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361).
- Pi et al. (2020). [Search-based User Interest Modeling with Lifelong Sequential Behavior Data for Click-Through Rate Prediction](https://arxiv.org/abs/2006.05639).
- Dosovitskiy et al. (2021). [An Image is Worth 16x16 Words](https://arxiv.org/abs/2010.11929).
- Nakkiran, Neyshabur, and Sedghi (2021). [The Deep Bootstrap Framework](https://arxiv.org/abs/2010.08127).
- Wightman, Touvron, and Jégou (2021). [ResNet strikes back](https://arxiv.org/abs/2110.00476).
- Hoffmann et al. (2022). [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556).
- Ardalani et al. (2022). [Understanding Scaling Laws for Recommendation Models](https://arxiv.org/abs/2208.08489).
- Anil et al. (2022). [On the Factory Floor](https://arxiv.org/abs/2209.05310).
- Zhai et al. (2024). [Actions Speak Louder than Words](https://proceedings.mlr.press/v235/zhai24a.html).
