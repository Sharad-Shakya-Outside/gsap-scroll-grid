document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const logoEl = document.getElementById("grid-logo");
  const logoRect = logoEl.getBoundingClientRect();

  const scaleX = (window.innerWidth + 90) / logoRect.width;
  const scaleY = (window.innerHeight + 90) / logoRect.height;

  const gridStack = document.getElementById("grid-stack");
  const gridStackRect = gridStack.getBoundingClientRect();
  const stackItems = document.querySelectorAll(".stack-item");

  const downstreamStartAt = 1.1;

  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".main",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      pin: true,
    },
  });

  tl.from(".grid__logo", {
    xPercent: 50,
    borderRadius: 0,

    scaleX: scaleX,
    scaleY: scaleY,
    transformOrigin: "center center",
    duration: 2,
  });

  tl.from(
    ".grid__green",
    {
      xPercent: -200,
      opacity: 0,
      duration: 1,
      ease: "power1.out",
    },
    downstreamStartAt
  );

  tl.from(
    ".grid__stack",
    {
      yPercent: -200,
      duration: 1,
      ease: "power1.out",
    },
    downstreamStartAt
  );

  stackItems.forEach((stackItem, index) => {
    tl.from(
      stackItem,
      {
        y: gridStackRect.y - stackItem.getBoundingClientRect().y,
        duration: 0.2 + index,
        ease: "power2.out",
      },
      downstreamStartAt + 0.4
    );
  });

  tl.from(
    ".grid__typo",
    {
      xPercent: 200,
      opacity: 0,
      duration: 1,
      ease: "power1.out",
    },
    downstreamStartAt
  );

  tl.from(
    ".grid__ticket",
    {
      xPercent: -200,
      opacity: 0,
      duration: 1,
      ease: "power1.out",
    },
    downstreamStartAt
  );

  tl.from(
    ".grid__travel",
    {
      xPercent: -200,
      opacity: 0,
      duration: 1,
      ease: "power1.out",
    },
    downstreamStartAt
  );

  tl.from(
    ".grid__mobile",
    {
      yPercent: 200,
      opacity: 0,
      duration: 1,
      ease: "power1.out",
    },
    downstreamStartAt
  );

  tl.from(
    ".grid__sign",
    {
      xPercent: 200,
      opacity: 0,
      duration: 1,
      ease: "power1.out",
    },
    downstreamStartAt
  );
});
