// Replace this simulator only after approval of the endpoint and consent text.
export function submitDemo(onSuccess, onError) {
  const timer = setTimeout(() => {
    try {
      onSuccess();
    } catch {
      onError();
    }
  }, 550);
  return () => clearTimeout(timer);
}
