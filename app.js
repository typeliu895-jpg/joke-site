const jokes = [
  "为什么程序员总分不清万圣节和圣诞节？因为 Oct 31 == Dec 25。",
  "我问电脑：你为什么这么慢？电脑：我在思考人生（其实是开了 37 个标签页）。",
  "Bug 不会消失，它只是从一个地方转移到另一个地方。",
  "写代码两小时，找分号三小时。",
  "产品经理说需求很简单，我的编译器都笑了。",
  "我不是懒，我是在等灵感和咖啡一起到达。"
];

const jokeEl = document.getElementById("joke");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  const index = Math.floor(Math.random() * jokes.length);
  jokeEl.textContent = jokes[index];
});