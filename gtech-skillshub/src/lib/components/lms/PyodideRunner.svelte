<script lang="ts">
	import PythonEditor from '$lib/components/PythonEditor.svelte';

	export let initialCode: string = "print('Hello, GTech SkillsHub!')";
</script>

<div class="not-prose my-10">
	<PythonEditor
		{initialCode}
		id="lesson-code"
		rows={Math.min(24, initialCode.split('\n').length + 1)}
	/>
</div>
