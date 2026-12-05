<script>
import PageNav from "$lib/components/PageNav.svelte";
import { PUZZLES, slugify } from "$lib/puzzles";
</script>

<svelte:head>
  <title>Congrats | No Let</title>
  <meta name="description" content="Congratulations on finishing No Let!" />
</svelte:head>

<main>
  <blockquote>
    <strong>Congratulations on finishing No Let!</strong>
  </blockquote>

  <p>
    So the answer is "yes". You <em>can</em> write JavaScript code without using
    <code>let</code>!
  </p>

  <p>
    If you enjoyed pure functional programming in JavaScript, you'd probably
    also enjoy using a language that's <em>designed</em> for pure functional
    programming. My personal favorite is <a href="https://www.haskell.org/"
    >Haskell</a>, but there are lots of others.
  </p>

  <p>
    I really appreciate you playing through No Let to the end. I hope you
    enjoyed it!
  </p>

  <p>~Ethan</p>

  <p class="ps">
    P.S. if you'd like to report a bug or suggest a new puzzle, feel absolutely
    free to <a href="https://github.com/ethmarks/nolet/issues/new"
    >open an issue</a> on GitHub.
  </p>

  <PageNav
    previous={{
      name: PUZZLES[PUZZLES.length - 1].name,
      slug: "/" + slugify(PUZZLES[PUZZLES.length - 1].name),
    }}
  />
</main>

<style lang="scss">
.ps {
  font-size: 0.9em;
}
</style>
