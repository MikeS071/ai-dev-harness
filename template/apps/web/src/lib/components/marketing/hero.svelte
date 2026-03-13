<script lang="ts">
  import { Boxes, Gauge, Layers3, ShieldCheck } from "@lucide/svelte";

  const pillars = [
    { icon: Layers3, title: "Structured start", copy: "Apps, services, packages, docs, and deploy scaffolding wired from day one." },
    { icon: ShieldCheck, title: "Security posture", copy: "Security, observability, testing, and roadmap docs start alongside the codebase." },
    { icon: Gauge, title: "Fast iteration", copy: "SvelteKit on the frontend and Go on the backend keep the starter practical and maintainable." },
    { icon: Boxes, title: "Component ready", copy: "The frontend is shaped for shadcn-svelte and future component-driven growth." }
  ];
</script>

<section class="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/90 p-8 shadow-sm backdrop-blur sm:p-12">
  <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(82,124,255,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(56,189,248,0.14),_transparent_28%)]"></div>
  <div class="relative grid gap-10 lg:grid-cols-[1.3fr_0.9fr]">
    <div class="space-y-6">
      <div class="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        <span class="h-2 w-2 rounded-full bg-primary"></span>
        Production-minded starter
      </div>
      <div class="space-y-4">
        <h1 class="max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">__PROJECT_NAME__ starts with structure, not cleanup.</h1>
        <p class="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">Use this scaffold to move directly into product work with a real frontend stack, a Dockerized Go backend, local infrastructure, and a docs system that does not have to be invented mid-flight.</p>
      </div>
      <div class="flex flex-wrap gap-3 text-sm">
        <span class="rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground">SvelteKit + shadcn-svelte</span>
        <span class="rounded-full bg-secondary px-4 py-2 font-medium text-secondary-foreground">Go API</span>
        <span class="rounded-full bg-secondary px-4 py-2 font-medium text-secondary-foreground">Docker + Postgres</span>
      </div>
    </div>
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
      {#each pillars as pillar}
        <article class="rounded-2xl border border-border/80 bg-background/85 p-4 shadow-sm">
          <svelte:component this={pillar.icon} class="mb-3 h-5 w-5 text-primary" />
          <h2 class="text-sm font-semibold tracking-tight">{pillar.title}</h2>
          <p class="mt-2 text-sm leading-6 text-muted-foreground">{pillar.copy}</p>
        </article>
      {/each}
    </div>
  </div>
</section>
