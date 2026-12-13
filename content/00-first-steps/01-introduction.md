# Introduction
Welcome to Essence Tutor!

Essence is a modelling language used to describe and solve constraint satisfaction problems (CSPs). It is declarative, meaning you do not need to have knowledge of _how_ to solve such problems to be able to solve them.

## What To Expect
By the end of this guide, you will have an understanding of CSPs and how to use Essence to model and solve them.

Essence Tutor contains two types of material: notes and exercises. You will learn Essence concepts before putting them into practice by working with example models. You will also be given real-world problems to solve from scratch throughout.

```yaml
tasks:
  - number: 1
    title: A task!
    description: Do something fun!
    boilerplate: |
      find x : int(1..3)
    
  - number: 2
    title: Another task!
    description: Do something else fun!
```

## How To Use This Guide
Essence Tutor is composed of two parts: the learning material and the runner.

> **Don't want to use the runner?** No problem! You can follow the guide with any Markdown viewer and text editor using the files in the directory you created when you ran `estut new`. You may want to view the [Conjure documentation](https://conjure.readthedocs.io/en/latest/welcome.html) to learn how to run models yourself.

The runner is designed to be used alongside an editor of your choice. All you have to do is open a text editor in this directory and follow along!

### Quick Tips!
If you're editing a model, the runner will automatically process it for you when you save your changes. 

Aside from this, you will interact with the runner via the keyboard. The bar at the bottom (TBC) will show all actions you
can take at a given time. Here are some of the common ones:
- `<enter>`: continue reading.
- `c`: mark reading as complete.
- `s`: skip task.
- `r`: manually re-run model.
- `q`/`<esc>`: quit.

```yaml
tasks:
  - number: 3
    title: A final task.
    description: You've finished the section!
```

## Feedback?
If you have feedback on how Essence Tutor works for you or have run into a problem, let us know!
[Submit an issue](https://github.com/conjure-cp/essence-tutor/issues/new).
