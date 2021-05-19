function context() {
  console.log(this.a); //In de console: 'a'
}

let a = {
  a: "a",
};

context.call(a);
