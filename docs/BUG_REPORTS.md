# Bug Reports – Swag Labs (saucedemo.com)

Found during exploratory testing with the `problem_user` account, on Chromium (Desktop).
Every bug has a regression test in [`tests/known-bugs.spec.ts`](../tests/known-bugs.spec.ts) marked with `test.fail()`:
the suite stays green while the bug exists and warns if the bug is ever fixed.

> Note: `problem_user` is an account that Sauce Labs built with intentional defects for training. The reports below follow the format I would use for a real product.

---

## BUG-01 – All products show the same broken image
| Field | Value |
|---|---|
| Severity | Medium |
| Priority | High (visible on the first screen after login) |
| User | `problem_user` / `secret_sauce` |

**Steps**
1. Log in as `problem_user`.
2. Look at the product list.

**Expected:** each product shows its own photo.
**Actual:** all 6 products show the same image (`/assets/sl-404-…jpg`, a "404" dog picture).

---

## BUG-02 – Sorting by price does not reorder the list
| Field | Value |
|---|---|
| Severity | Medium |
| Priority | Medium |

**Steps**
1. Log in as `problem_user`.
2. In the sort menu choose **Price (low to high)**.

**Expected:** prices in ascending order ($7.99, $9.99, $15.99, …).
**Actual:** order does not change: $29.99, $9.99, $15.99, $49.99, $7.99, $15.99.

---

## BUG-03 – "Remove" on the product list does not remove the product
| Field | Value |
|---|---|
| Severity | High (user cannot control what they buy) |
| Priority | High |

**Steps**
1. Log in as `problem_user`.
2. Click **Add to cart** on "Sauce Labs Backpack" and "Sauce Labs Bike Light" (badge shows 2).
3. Click **Remove** on "Sauce Labs Backpack".

**Expected:** badge shows 1.
**Actual:** badge stays at 2; the product is still in the cart.

---

## BUG-04 – Typing the last name overwrites the first name on checkout
| Field | Value |
|---|---|
| Severity | Critical (purchase cannot be completed) |
| Priority | High |

**Steps**
1. Log in as `problem_user`, add any product, open the cart and click **Checkout**.
2. Type "Ana" in **First Name**.
3. Type "Silva" in **Last Name**.
4. Fill **Zip/Postal Code** and click **Continue**.

**Expected:** First Name = "Ana", Last Name = "Silva"; user goes to the overview page.
**Actual:** each letter typed in Last Name replaces the First Name field; Last Name stays empty and the form shows "Error: Last Name is required". The order cannot be completed.
