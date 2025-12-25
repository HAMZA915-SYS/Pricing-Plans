# How to Use the Pricing Component

This pricing table is designed as a reusable component.

---

## 1. HTML Integration

Copy the pricing section markup from `index.html` into your project where you
want the pricing section to appear.

Make sure the structure and class names remain unchanged.

Example:
```html
<section class="pricing">
  <div class="pricing-header">
    <h2>Our Plans</h2>

    <div class="billing-toggle">
      <span>Monthly</span>
      <button aria-pressed="false">
        <span class="knob"></span>
      </button>
      <span>Yearly</span>
    </div>
  </div>

  <div class="plans">
    <article class="plan">
      ...
    </article>

    <article class="plan popular">
      <span class="badge">Most Popular</span>
      ...
    </article>

    <article class="plan">
      ...
    </article>
  </div>
</section>
