<script lang="ts">
	import { controls } from './controls';
	export let id: string;
	export let values: string[];
	export let disabled = false;
	export let invalidate: () => void;
</script>

<div class="options">
	{#each controls[id].fields as [name, initial, rule, max], i (name)}
		<label
			>{name}
			{#if Array.isArray(rule)}
				<select
					{disabled}
					value={values[i]}
					on:change={(e) => {
						values[i] = e.currentTarget.value;
						invalidate();
					}}
				>
					{#each rule as option (option)}<option>{option}</option>{/each}
				</select>
			{:else if rule === 'lines'}
				<textarea {disabled} rows="5" bind:value={values[i]} on:input={invalidate}></textarea>
			{:else if typeof rule === 'number' && max !== undefined}
				<input
					{disabled}
					type="number"
					step="1"
					min={rule}
					{max}
					value={values[i]}
					placeholder={initial}
					on:input={(e) => {
						values[i] = e.currentTarget.value;
						invalidate();
					}}
				/>
			{:else}
				<input
					{disabled}
					type={rule === 'color' ? 'color' : 'text'}
					maxlength={typeof rule === 'number' ? rule : undefined}
					value={values[i]}
					placeholder={initial}
					on:input={(e) => {
						values[i] = e.currentTarget.value;
						invalidate();
					}}
				/>
			{/if}
		</label>
	{/each}
</div>

<style>
	.options {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
		gap: 0.7rem;
	}
	.options label {
		display: block;
		margin: 0;
	}
	.options :is(input, select, textarea) {
		display: block;
		width: 100%;
		margin-top: 0.3rem;
		font-weight: 400;
	}
	.options input[type='color'] {
		padding: 4px;
		cursor: pointer;
	}
</style>
