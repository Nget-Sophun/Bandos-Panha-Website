'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar as CalendarIcon,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Megaphone,
  UsersRound,
} from 'lucide-react';

export type PublicCalendarEvent = {
  id: string;
  title: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
  location: string | null;
  category: string;
  audience: string | null;
  academicYear: string | null;
  isAllDay: boolean;
  isFeatured: boolean;
  imageUrl: string | null;
  imageAlt: string | null;
};

type SchoolCalendarProps = {
  events?: PublicCalendarEvent[];
};

const fallbackImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBh8h49N3sJRT-kXoLf7m8HBcF3os4PzebN1q2L4-HY1vi1p8uVNtzIBDggexCjkeclu-doJZ8YSPVQpibWZMoPoYuw9se3k3z9ePsm_wcrtKa9O52rUmdLW82KmuwITwi4lM1pDpZLDOi-4ndLX-Hsj2ATd9b5t0GXp1NAsuGj86OocK172evl6QwU7PCjTv-Ryt0uv5vMPN_br6bRYKRc55kBt21RgeSVr37MQerlg2ZSbN_6Sa8s75PNglX5dcx-BYQgPxPCXx8';

const categoryStyles: Record<string, string> = {
  academic: 'bg-[#e6f0ea] text-[#00502e] border-[#b9d0c3]',
  holiday: 'bg-[#fff1d6] text-[#765f2d] border-[#ead39f]',
  admission: 'bg-[#eaf0ff] text-[#244a8f] border-[#c6d5f5]',
  event: 'bg-[#f3e8ff] text-[#5b3a83] border-[#dcc6ef]',
  notice: 'bg-[#fde8e8] text-[#8a2f2f] border-[#efc7c7]',
};

function labelize(value: string | null) {
  return value
    ? value
        .split('_')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
    : 'General';
}

function parseDate(value: string) {
  return new Date(value);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parseDate(value));
}

function formatShortDay(value: string) {
  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
  }).format(parseDate(value));
}

function formatShortMonth(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
  }).format(parseDate(value)).toUpperCase();
}

function formatTimeRange(event: PublicCalendarEvent) {
  if (event.isAllDay || !event.startTime) {
    return 'All day';
  }

  const start = event.startTime.slice(11, 16);
  const end = event.endTime ? event.endTime.slice(11, 16) : '';

  return end ? `${start} - ${end}` : start;
}

function formatDateRange(event: PublicCalendarEvent) {
  if (!event.endDate || event.endDate === event.startDate) {
    return formatDate(event.startDate);
  }

  return `${formatDate(event.startDate)} - ${formatDate(event.endDate)}`;
}

function getMonthDays(displayDate: Date) {
  const year = displayDate.getUTCFullYear();
  const month = displayDate.getUTCMonth();
  const firstDay = new Date(Date.UTC(year, month, 1));
  const lastDay = new Date(Date.UTC(year, month + 1, 0));
  const leadingDays = firstDay.getUTCDay();
  const daysInMonth = lastDay.getUTCDate();
  const visibleDays = leadingDays + daysInMonth;
  const trailingDays = (7 - (visibleDays % 7)) % 7;

  return [
    ...Array.from({ length: leadingDays }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ...Array.from({ length: trailingDays }, () => null),
  ];
}

function isSameUtcDay(dateValue: string, displayDate: Date, day: number) {
  const date = parseDate(dateValue);

  return (
    date.getUTCFullYear() === displayDate.getUTCFullYear() &&
    date.getUTCMonth() === displayDate.getUTCMonth() &&
    date.getUTCDate() === day
  );
}

function getDisplayDate(events: PublicCalendarEvent[]) {
  const now = new Date();
  const upcoming = events.find((event) => parseDate(event.startDate) >= now);
  const first = upcoming ?? events[0];

  return first ? parseDate(first.startDate) : now;
}

function isSameUtcMonth(dateValue: string, displayDate: Date) {
  const date = parseDate(dateValue);

  return (
    date.getUTCFullYear() === displayDate.getUTCFullYear() &&
    date.getUTCMonth() === displayDate.getUTCMonth()
  );
}

function shiftUtcMonth(date: Date, monthOffset: number) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + monthOffset, 1));
}

const calendarSlideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 64 : -64,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -64 : 64,
    opacity: 0,
  }),
};

export function SchoolCalendar({ events = [] }: SchoolCalendarProps) {
  const [displayDate, setDisplayDate] = useState(() => getDisplayDate(events));
  const [slideDirection, setSlideDirection] = useState(1);
  const monthDays = useMemo(() => getMonthDays(displayDate), [displayDate]);
  const featuredEvent = events.find((event) => event.isFeatured) ?? events[0] ?? null;
  const heroImage = featuredEvent?.imageUrl ?? fallbackImage;
  const monthLabel = new Intl.DateTimeFormat('en', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(displayDate);
  const monthKey = `${displayDate.getUTCFullYear()}-${displayDate.getUTCMonth()}`;
  const displayedMonthEvents = useMemo(
    () => events.filter((event) => isSameUtcMonth(event.startDate, displayDate)),
    [displayDate, events],
  );
  const categories = Array.from(new Set(displayedMonthEvents.map((event) => event.category)));
  const handleMonthChange = (monthOffset: number) => {
    setSlideDirection(monthOffset);
    setDisplayDate((currentDate) => shiftUtcMonth(currentDate, monthOffset));
  };

  return (
    <main className="w-full">
      <header className="relative bg-surface px-5 sm:px-8 py-14 sm:py-20 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-7">
            <motion.h1
              animate={{ opacity: 1, y: 0 }}
              className="font-headline text-4xl sm:text-5xl font-bold leading-tight text-primary md:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.1 }}
            >
              School Calendar
            </motion.h1>
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="max-w-xl text-base sm:text-xl leading-relaxed text-on-surface-variant"
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
            >
              Key academic dates, holidays, admissions milestones, and school events for the Bandos Panha community.
            </motion.p>
          </div>

          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            className="overflow-hidden rounded-[28px] border border-outline-variant/10 bg-white shadow-2xl"
            initial={{ opacity: 0, scale: 0.96 }}
            transition={{ delay: 0.25 }}
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                alt={featuredEvent?.imageAlt ?? 'Bandos Panha school calendar'}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
                src={heroImage}
              />
            </div>
            <div className="p-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary-container/30 text-secondary">
                  <Megaphone aria-hidden className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                    {featuredEvent ? labelize(featuredEvent.category) : 'Updates'}
                  </p>
                  <h2 className="mt-2 font-headline text-2xl font-bold text-primary">
                    {featuredEvent?.title ?? 'Calendar updates are being prepared'}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                    {featuredEvent ? formatDateRange(featuredEvent) : 'Published school events will appear here once approved.'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <section className="bg-surface-container-low px-8 py-16 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-headline text-4xl font-bold italic text-primary">{monthLabel}</h2>
              <p className="mt-2 text-on-surface-variant">{displayedMonthEvents.length} published calendar item{displayedMonthEvents.length === 1 ? '' : 's'}</p>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <div className="flex items-center gap-2">
                <button
                  aria-label="Show previous month"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant/20 bg-white text-primary shadow-sm transition hover:bg-surface"
                  onClick={() => handleMonthChange(-1)}
                  type="button"
                >
                  <ChevronLeft aria-hidden className="h-5 w-5" />
                </button>
                <button
                  aria-label="Show next month"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant/20 bg-white text-primary shadow-sm transition hover:bg-surface"
                  onClick={() => handleMonthChange(1)}
                  type="button"
                >
                  <ChevronRight aria-hidden className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-wrap justify-start gap-3 md:justify-end">
                {(categories.length ? categories : ['academic', 'holiday', 'event']).map((category) => (
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-widest ${
                      categoryStyles[category] ?? 'border-[#d9e5de] bg-white text-[#42544b]'
                    }`}
                    key={category}
                  >
                    {labelize(category)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-outline-variant/10 bg-white shadow-xl">
            <AnimatePresence custom={slideDirection} initial={false} mode="wait">
              <motion.div
                animate="center"
                custom={slideDirection}
                exit="exit"
                initial="enter"
                key={monthKey}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                variants={calendarSlideVariants}
              >
                <div className="grid grid-cols-7 bg-surface-container-low/60">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div className="py-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-on-surface-variant" key={day}>
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 auto-rows-[92px] sm:auto-rows-[132px]">
                  {monthDays.map((day, index) => {
                    const dayEvents = day
                      ? displayedMonthEvents.filter((event) => isSameUtcDay(event.startDate, displayDate, day)).slice(0, 2)
                      : [];

                    return (
                      <div
                        className={`border-t border-outline-variant/10 p-3 ${index % 7 === 6 ? '' : 'border-r'} ${
                          day ? 'bg-white' : 'bg-surface-container-low/30'
                        }`}
                        key={`${day ?? 'blank'}-${index}`}
                      >
                        {day ? <span className="text-sm font-bold text-primary">{day}</span> : null}
                        <div className="mt-2 space-y-1.5">
                          {dayEvents.map((event) => (
                            <div
                              className={`truncate rounded-md border px-2 py-1 text-[11px] font-semibold ${
                                categoryStyles[event.category] ?? 'border-[#d9e5de] bg-[#f8faf9] text-[#42544b]'
                              }`}
                              key={event.id}
                            >
                              {event.title}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="bg-surface px-8 py-20 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <h2 className="font-headline text-4xl font-bold italic text-primary">Upcoming Dates</h2>
            <p className="text-lg leading-relaxed text-on-surface-variant">
              Published events are reviewed by the school team before appearing on this page.
            </p>
          </div>

          <div className="space-y-5">
            {events.length === 0 ? (
              <div className="rounded-[24px] border border-outline-variant/10 bg-surface-container-low p-8">
                <CalendarDays aria-hidden className="h-8 w-8 text-secondary" />
                <h3 className="mt-4 font-headline text-2xl font-bold text-primary">No published events yet</h3>
                <p className="mt-2 text-on-surface-variant">Please check back for the latest academic dates and school events.</p>
              </div>
            ) : (
              events.map((event) => (
                <article
                  className="grid gap-5 rounded-[24px] border border-outline-variant/10 bg-surface-container-low/40 p-5 transition hover:bg-white hover:shadow-xl sm:grid-cols-[88px_1fr]"
                  key={event.id}
                >
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-80">{formatShortMonth(event.startDate)}</span>
                    <span className="font-headline text-3xl font-bold">{formatShortDay(event.startDate)}</span>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${
                          categoryStyles[event.category] ?? 'border-[#d9e5de] bg-white text-[#42544b]'
                        }`}
                      >
                        {labelize(event.category)}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-outline-variant/20 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
                        <UsersRound aria-hidden className="h-3.5 w-3.5" />
                        {labelize(event.audience)}
                      </span>
                    </div>
                    <h3 className="mt-3 font-headline text-2xl font-bold italic text-primary">{event.title}</h3>
                    {event.description ? (
                      <p className="mt-2 leading-7 text-on-surface-variant">{event.description}</p>
                    ) : null}
                    <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-primary">
                      <span className="inline-flex items-center gap-2">
                        <CalendarIcon aria-hidden className="h-4 w-4 text-secondary" />
                        {formatDateRange(event)}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Clock aria-hidden className="h-4 w-4 text-secondary" />
                        {formatTimeRange(event)}
                      </span>
                      {event.location ? (
                        <span className="inline-flex items-center gap-2">
                          <MapPin aria-hidden className="h-4 w-4 text-secondary" />
                          {event.location}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
