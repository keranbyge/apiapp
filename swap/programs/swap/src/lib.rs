use anchor_lang::prelude::*;

declare_id!("4NsmVqvL6RUP7DvoiNaarD7EVqErZM3qL2rnsFYdyvn8");

#[program]
pub mod swap {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
