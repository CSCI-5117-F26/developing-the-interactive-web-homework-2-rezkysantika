<script lang="ts">
    import { authClient } from "#lib/auth-client.js";
    let mode = $state("login");
    let name = $state("");
    let email = $state("");
    let password = $state("");
    let message = $state("");

    function showLogIn() {
        mode = "login";
        message = "";
    }

    function showSignUp() {
        mode = "signup";
        message = "";
    }

    async function logIn() {
        const result = await authClient.signIn.email({
            email: email,
            password: password,
        });

        if (result.error) {
            message = "Could not log in: " + result.error.message;
        } else {
            window.location.href = "/todos";
        }
    }

    async function signUp() {
        const result = await authClient.signUp.email({
            name: name,
            email: email,
            password: password,
        });

        if (result.error) {
            message = "Could not sign up: " + result.error.message;
        } else {
            window.location.href = "/todos";
        }
    }

    async function logInWithGoogle() {
        await authClient.signIn.social({
            provider: "google",
            callbackURL: "/todos",
        });
    }
</script>

<svelte:head>
    <title>my stickies</title>
</svelte:head>

<main class="center-page" style="padding: 24px;">
    <div class="sticky yellow" style="width: 100%; max-width: 420px; padding: 24px 28px;">
        <h1 style="margin: 0 0 8px; font-size: 32px;">my stickies</h1>
        <p style="margin: 0 0 16px; font-size: 16px;">app for my personal to do list management.</p>

        <div style="display: flex; gap: 12px; margin-bottom: 16px;">
            <button type="button" class="btn" class:btn-light={mode === "signup"} style="flex-grow: 1; justify-content: center; padding: 10px;" onclick={showLogIn}>Log in</button>
            <button type="button" class="btn" class:btn-light={mode === "login"} style="flex-grow: 1; justify-content: center; padding: 10px;" onclick={showSignUp}>Sign up</button>
        </div>

        {#if mode === "signup"}
            <input class="login-input" bind:value={name} placeholder="name" />
        {/if}
        <input class="login-input" type="email" bind:value={email} placeholder="email" />
        <input class="login-input" type="password" bind:value={password} placeholder="password" />

        {#if mode === "signup"}
            <p style="margin: 0 0 12px; font-size: 14px; color: #555555;">password: at least 8 characters</p>
            <button type="button" class="btn" style="width: 100%; justify-content: center; padding: 10px;" onclick={signUp}>Create account</button>
        {:else}
            <button type="button" class="btn" style="width: 100%; justify-content: center; padding: 10px;" onclick={logIn}>Log in</button>
        {/if}

        {#if message}
            <p style="color: #b3261e;">{message}</p>
        {/if}

        <div class="or-line">
            <span style="flex-grow: 1; height: 1px; background-color: #d6c98a;"></span>
            or
            <span style="flex-grow: 1; height: 1px; background-color: #d6c98a;"></span>
        </div>

        <button type="button" class="btn btn-light google-button" onclick={logInWithGoogle}>
            Continue with Google
        </button>
    </div>
</main>

<style>
    .login-input {
        display: block;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 10px;
        padding: 10px 14px;
        border: 1px solid #cfc8a0;
        border-radius: 4px;
        background-color: #fffae0;
        font-family: inherit;
        font-size: 16px;
    }

    .or-line {
        display: flex;
        align-items: center;
        gap: 16px;
        margin: 16px 0;
        color: #555555;
    }

    .google-button {
        width: 100%;
        justify-content: center;
        padding: 10px;
        border-color: #1f1f1f;
    }
</style>