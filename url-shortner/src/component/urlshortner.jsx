const UrlShortner = () => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [postData, { isLoading, isError }] = useCreateShortUrlMutation();
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (event) => {
    setOriginalUrl(event.target.value);
    setErrorMsg("");
  };

  const handleShorten = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setShortUrl("");
    setCopied(false);
    if (!originalUrl) {
      setErrorMsg("Please enter a URL.");
      return;
    }
    try {
      const response = await postData({ originalUrl }).unwrap();
      setShortUrl(response.shortUrl);
    } catch (error) {
      setErrorMsg("Failed to shorten URL. Please try again.");
    }
  };

  const copyShortUrl = () => {
    if (shortUrl) {
      navigator.clipboard.writeText(shortUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <div className={styles.app}>
      <div className={styles.logoArea}>
        <img src="/logo192.png" alt="Logo" className={styles.logoImg} />
      </div>
      <h1 className={styles.title}>URL Shortener</h1>
      <p className={styles.subtitle}>Paste your long URL below and get a short link instantly!</p>
      <form className={styles.input_group} onSubmit={handleShorten}>
        <input
          type="text"
          value={originalUrl}
          onChange={handleChange}
          placeholder="Enter your long URL..."
          className={styles.input}
          autoFocus
        />
        <button type="submit" className={styles.shorten_btn} disabled={isLoading}>
          {isLoading ? "Shortening..." : "Shorten"}
        </button>
      </form>
      {errorMsg && <div className={styles.errorMsg}>{errorMsg}</div>}
      {shortUrl && (
        <div className={styles.links}>
          <div className={styles.link_card}>
            <a href={shortUrl} target="_blank" rel="noopener noreferrer" className={styles.shortUrlLink}>
              {shortUrl}
            </a>
            <button className={styles.copy_btn} onClick={copyShortUrl}>
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UrlShortner;