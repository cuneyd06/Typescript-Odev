
type ParseRouteParams<T extends string> =
 
  T extends `:${infer Param}/${infer Rest}`
    ? { [K in `:${Param}`]: number } 
    : T extends `:${infer Param}`
      ? { [K in `:${Param}`]: number } 
      : { anyParam: any }; 

type Route1 = "/users/:id";
type Route2 = "/posts/:postId/comments/:commentId";

type Params1 = ParseRouteParams<Route1>;
type Params2 = ParseRouteParams<Route2>;

const p1: Params1 = { ":id": 123 }; 
const p2: Params2 = { ":postId": 1 }; 


const shouldBeCorrect1 = { id: "123" };
const shouldBeCorrect2 = { postId: "abc", commentId: "xyz" };


const errorP1: Params1 = { userId: "123" };        
const errorP2: Params2 = { postId: "abc" };        
console.log("HATALI Sürüm çalıştıysa bile bu sonuç GÜVENİLMEZ:", p1, p2);
