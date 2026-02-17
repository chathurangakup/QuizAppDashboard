export interface Wallet {
  id: string;
  total_earnings: string;
  today_earnings: string;
  available_to_withdraw: string;
  created_at: string;
  updated_at: string;
}

export interface WalletResponse {
  wallet: Wallet;
}

export interface WalletState {
  wallet: Wallet | null;
  isLoading: boolean;
  error: string | null;
}

export interface UpdateWalletPayload {
  user_id: string;
  total_earnings: number;
  today_earnings: number;
  available_to_withdraw: number;
  transaction_type: string;
}
