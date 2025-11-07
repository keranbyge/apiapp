use anchor_lang::{prelude::*};

declare_id!("B4FF9nQ47dHXvZnH1AxniMye73qV2QMW1WU4FxjZBv7k");

#[program]
pub mod calc {
    use super::*;

    pub fn init()->Result<()>{
        
    }

}

#[account]
struct DataShape {
    pub num:u32
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(init,payer = signer,space = 8 + 4)]
    pub account: Account<'info,DataShape>,
    system_program: Program<'info,System>,
    #[account(mut)]
    signer:Signer<'info>
}