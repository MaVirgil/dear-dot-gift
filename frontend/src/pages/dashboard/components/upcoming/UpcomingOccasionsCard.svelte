<script>
  import { link } from "svelte-routing";
  import SectionedCard from "../../../../components/sectionedCard/SectionedCard.svelte";
  import Section from "../../../../components/sectionedCard/Section.svelte";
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

<div class='card-container'>
  <div class="header-container">
    <h3 class='section-header'>Upcoming</h3>
  </div>
  <SectionedCard>
  {#each upcomingOccasions as occasion (occasion.id)}
    <Section href='/dashboard/recipients/{occasion.recipient.id}'>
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
  {/each}
  </SectionedCard>
</div>

<style>
  .card-container {
    width: 100%;
    max-width: 800px;
    padding: 0;
    margin: 0;
  }

  .section-header {
    margin: 0;
  }

  .header-container {
    margin: var(--gap-large) 0 var(--gap-normal) 0;
    padding-inline: var(--gap-tiny);
    display: flex;
    justify-content: space-between;
    align-items: end;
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

  .name {
    font-weight: bold;
    text-align: left;
  }

  .month, .occasion, .days-remaining {
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }
</style>