<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Demo-only choices live in a shared React provider above the route outlet, not browser storage or a server; this keeps tab navigation consistent without collecting financial data.
- Derive ledger status and investment totals from the shared demo reducer so completed purchases cannot be invested twice and paused cards/days are excluded.
