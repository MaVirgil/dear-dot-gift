<script>
  import { link } from "svelte-routing";
  import SectionedCard from "../../../components/sectionedCard/SectionedCard.svelte";
  import Section from "../../../components/sectionedCard/Section.svelte";
  import CaretRightIcon from "phosphor-svelte/lib/CaretRightIcon";

  const { recipients } = $props();

  const upcomingOccasions = $derived.by(() => {
    const MS_PER_DAY = 24 * 60 * 60 * 1000;
    const DAYS_UNTIL_THRESHOLD = import.meta.env.VITE_DAYS_UNTIL_THRESHOLD || 60;

    const today = new Date();
    // set time to midnight, otherwise an occasion that happens today will be shown as passed
    today.setHours(0, 0, 0, 0);

    const result = [];

    recipients.forEach((recipient) => {
      recipient.occasions.forEach((occasion) => {

        // convert ISO-string to local-time
        const [year, month, day] = occasion.date.split('-');
        const occasionDate = new Date(
          year,
          month - 1,
          day
        );

        let nextDate;

        if (occasion.recurring) {
          const currentYear = today.getFullYear();

          const thisYearsDate = new Date(
            currentYear,
            occasionDate.getMonth(),
            occasionDate.getDate()
          );

          const hasPassed = thisYearsDate < today;

          if (hasPassed) {
            nextDate = new Date(
              currentYear + 1,
              thisYearsDate.getMonth(),
              thisYearsDate.getDate()
            );
          } else {
            nextDate = thisYearsDate;
          }
        } else {
          nextDate = occasionDate;
        }

        const daysUntil = Math.round((nextDate - today) / MS_PER_DAY);

        if (daysUntil <= DAYS_UNTIL_THRESHOLD && daysUntil >= 0) {
          result.push({ 
            recipient: recipient,
            name: occasion.name,
            id: occasion.id,
            nextDate,
            daysUntil: daysUntil,
          });
        }
      });
    });

    return result.sort((a, b) => a.nextDate - b.nextDate);
  });
</script>

<SectionedCard>
{#each upcomingOccasions as occasion (occasion.id)}
  <a href='/dashboard/recipient/{occasion.recipient.id}' use:link class='link-wrapper'>
  <Section>
        <div class='segment'>
          <div class='section-date'>
            <p class='day'>{occasion.nextDate.getDate()}</p>
            <p class='month'>{
                occasion.nextDate
                  .toLocaleDateString('en-GB', {month: 'short'})
                  .toUpperCase()
            }</p>
          </div>
          <div class="section-data">
            <p class='name'>{occasion.recipient.name}</p>
            <p class='occasion'>{occasion.name}</p>
          </div>
        </div>
        <div class='segment'>
          <p class='days-remaining'>{
            occasion.daysUntil === 0
              ? 'today' 
              : occasion.daysUntil + ' days remaining'
          }</p>
          <CaretRightIcon />
        </div>
      </Section>
    </a>
{/each}
</SectionedCard>

<style>
  .link-wrapper {
    color: inherit;
  }
  .segment {
    display: flex;
    gap: var(--gap-normal);
    align-items: center;
    text-align: center;
  }

  .section-date, .section-data {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .section-data {
    gap: var(--gap-small);
  }

  p {
    margin: 0;
  }

  .month, .occasion, .days-remaining {
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }
</style>