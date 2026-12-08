export function MetadataLink({ value }: { value: string }) {
  const identifier = value.trim();
  let url = identifier;
  if (/^10\.\d{4,}\/\S+$/i.test(identifier)) {
    url = `https://doi.org/${identifier}`;
  } else if (/^(?:hdl:)?\d+(?:\.\d+)*\/\S+$/i.test(identifier)) {
    url = `https://hdl.handle.net/${identifier.replace(/^hdl:/i, '')}`;
  }

  const destination = URL.canParse(url) ? new URL(url) : null;
  if (destination?.protocol !== 'https:' && destination?.protocol !== 'http:') {
    return <>{value}</>;
  }

  return (
    <a href={destination.href} target="_blank" rel="noopener noreferrer" className="break-words text-primary underline">
      {value}
    </a>
  );
}
