import { announcement } from '../../data/site';

export function AnnouncementBar() {
  return (
    <div className="announcement">
      <div className="announcement__track">
        {announcement.map((message, index) => (
          <span className="announcement__item" key={message}>
            {message}
            {index < announcement.length - 1 && (
              <span className="announcement__dot" aria-hidden="true">
                •
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
