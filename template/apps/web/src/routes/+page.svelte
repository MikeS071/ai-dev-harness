<script lang="ts">
  import Hero from "$lib/components/marketing/hero.svelte";

  const docs = [
    "PROJECT_OVERVIEW.md",
    "SPEC.md",
    "docs/API_CONTRACTS.md",
    "docs/SECURITY_MODEL.md",
    "docs/OBSERVABILITY_SPEC.md",
    "docs/DELIVERY_ROADMAP_CHECKLIST.md"
  ];

  const commands = [
    "cp .env.example .env",
    "./scripts/bootstrap.sh",
    "make up",
    "make web-dev"
  ];
</script>

<svelte:head>
  <title>__PROJECT_NAME__</title>
  <meta name="description" content="A production-minded starter project scaffold." />
</svelte:head>

<section class="mx-auto flex min-h-screen max-w-7xl flex-col gap-10 px-6 py-8 sm:px-8 lg:px-10">
  <Hero />

  <div class="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
    <article class="rounded-[1.5rem] border border-border bg-card p-6 shadow-sm">
      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">Start here</p>
      <h2 class="mt-3 text-2xl font-semibold tracking-tight">Immediate setup path</h2>
      <ol class="mt-5 space-y-3 text-sm text-muted-foreground">
        {#each commands as command, index}
          <li class="flex items-center justify-between gap-4 rounded-xl border border-border/70 bg-background px-4 py-3">
            <span>{index + 1}. <code class="font-mono text-foreground">{command}</code></span>
          </li>
        {/each}
      </ol>
    </article>

    <article class="rounded-[1.5rem] border border-border bg-card p-6 shadow-sm">
      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">Docs scaffold</p>
      <h2 class="mt-3 text-2xl font-semibold tracking-tight">Key artefacts are already in place</h2>
      <ul class="mt-5 grid gap-3 text-sm text-muted-foreground">
        {#each docs as doc}
          <li class="rounded-xl border border-border/70 bg-background px-4 py-3 font-mono text-foreground">{doc}</li>
        {/each}
      </ul>
    </article>
  </div>
</section>
