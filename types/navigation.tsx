export type RootStackParamList = {
  Login: undefined;
  Posts: undefined;
  Counter: undefined;
  Details: { 
    post: { userId: number; id: number; title: string; body: string } 
  };
};
