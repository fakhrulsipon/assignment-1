1. What are some differences between interfaces and types in TypeScript?
Answer: TypeScript এ interface আর type দুটোর কাজ অনেকটা একই object এর structure define করা।
কিন্তু কিছু পার্থক্য আছে যেমন:
Interface শুধুমাত্র object structure define করতে বেশি ব্যবহৃত হয়।
কিন্তু type object ছাড়াও union, primitive, tuple সবকিছুতেই ব্যবহার করা যায়।
Interface extend করা সহজ, inheritance খুব clean।
Type দিয়েও extend করা যায়, কিন্তু syntax একটু আলাদা।
Interface আবার declare করে বাড়ানো যায়।
Type এ declare করে বাড়ানো যায় না — করলে error।
Interface কখনোই union type হতে পারে না।
Type আরও powerful কারণ union & intersection সাপোর্ট করে

2. What is the use of the keyof keyword in TypeScript? Provide an example.
Answer: keyof হলো TypeScript এর একটি keyword যেটা কোনো object type এর সব key কে union type হিসেবে দেয়। যাতে আমরা শুধুমাত্র valid property name ব্যবহার করতে পারি — এতে type-safety বাড়ে। মানে, কোনো object-এর property গুলোর নামকে type হিসেবে ব্যবহার করতে দেয়।

An Example:

simple object type:
type Student = {
  id: number;
  name: string;
};

after using keyof keyword:
keyof Student
then output:
"id" | "name"


