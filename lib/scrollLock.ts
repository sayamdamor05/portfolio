// Reference-counted body scroll lock so the drawer and modal can't fight each other.
let locks = 0;

export function lockScroll(): () => void {
  locks += 1;
  document.body.style.overflow = "hidden";
  return () => {
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.body.style.overflow = "";
  };
}
