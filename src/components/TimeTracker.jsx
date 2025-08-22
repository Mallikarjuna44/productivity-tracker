export default function TimeTracker({ siteTimes }) {
  return (
    <div>
      <h3 className="font-semibold mt-3">Tracked Websites</h3>
      <ul className="list-disc pl-5">
        {Object.entries(siteTimes).map(([site, time]) => (
          <li key={site}>
            {site}: {time} min
          </li>
        ))}
      </ul>
    </div>
  );
}
