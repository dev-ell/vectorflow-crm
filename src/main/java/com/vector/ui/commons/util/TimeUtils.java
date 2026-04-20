package com.vector.ui.commons.util;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.Month;
import java.time.YearMonth;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.TextStyle;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.TimeZone;

import lombok.experimental.UtilityClass;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@UtilityClass
public class TimeUtils {

    public static final long MS_PER_SEC = 1000;

    public static final long SECS_PER_MIN = 60L;
    public static final long SECS_PER_HOUR = 60L * SECS_PER_MIN;
    public static final long SECS_PER_DAY = 24L * SECS_PER_HOUR;

    public static final long MS_PER_MIN = SECS_PER_MIN * MS_PER_SEC;
    public static final long MS_PER_HOUR = SECS_PER_HOUR * MS_PER_SEC;
    public static final long MS_PER_DAY = SECS_PER_DAY * MS_PER_SEC;

    private static final List<SimpleDateFormat> SIMPLE_DATE_FORMATS = Collections.unmodifiableList(Arrays.asList(
    // @formatter:off

        new SimpleDateFormat("E MMM dd HH:mm:ss z yyyy"),
        new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"),
        new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ"),
        new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'"),
        new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ssZ"),
        new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS"),
        new SimpleDateFormat("yyyy-MM-dd HH:mm:ss"),
        new SimpleDateFormat("yyyy/MM/dd HH:mm:ss"),
        new SimpleDateFormat("yyyy/MM/dd"),
        new SimpleDateFormat("yyyy-MM-dd"),
        new SimpleDateFormat("MMM dd, yyyy"),
        new SimpleDateFormat("dd MMM, yyyy"),
        new SimpleDateFormat("dd MMM yyyy"),
        new SimpleDateFormat("dd-MMM-yyyy")

    // @formatter:on
    ));

    public static Date timeStrtoDate(String timeStr) {
        for (SimpleDateFormat sdf : SIMPLE_DATE_FORMATS) {
            try {
                return sdf.parse(timeStr);
            } catch (ParseException ignored) {
                // NO-OP
            }
        }

        return null;
    }

    public static Date getCurrentDate() {
        return new Date();
    }

    public static long getCurrentTimeInSec() {
        return new Date().getTime() / MS_PER_SEC;
    }

    public static long getCurrentTimeInMilliSec() {
        return new Date().getTime();
    }

    public static long getDayStartTimeInSec() {
        return getDayStartTimeInSec(getCurrentTimeInSec());
    }

    public static long getDayStartTimeInSec(long timeInSec) {
        return (timeInSec / SECS_PER_DAY) * SECS_PER_DAY;
    }

    public static long getPrevDayStartTimeInSec() {
        return getPrevDayStartTimeInSec(getCurrentTimeInSec());
    }

    public static long getPrevDayStartTimeInSec(long timeInSec) {
        return ((timeInSec - SECS_PER_DAY) / SECS_PER_DAY) * SECS_PER_DAY;
    }

    public static long getNextDayStartTimeInSec() {
        return getNextDayStartTimeInSec(getCurrentTimeInSec());
    }

    public static long getNextDayStartTimeInSec(long timeInSec) {
        return ((timeInSec + SECS_PER_DAY) / SECS_PER_DAY) * SECS_PER_DAY;
    }

    public static Calendar getCalendar(boolean resetToStartOfTheDay) {
        Calendar cal = Calendar.getInstance();

        if (resetToStartOfTheDay) {
            resetCalendarToStartOfTheDay(cal);
        }

        return cal;
    }

    // Set Calendar to 00:00:00
    private static void resetCalendarToStartOfTheDay(Calendar cal) {
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
    }

    public static Calendar getCalendar(int calField, int unit, boolean resetToStartOfTheDay) {
        return getCalendar(getCurrentTimeInSec(), calField, unit, resetToStartOfTheDay);
    }

    public static Calendar getCalendar(long timeInSecs, int calField, int unit, boolean resetToStartOfTheDay) {
        Calendar cal = Calendar.getInstance();
        cal.setTimeInMillis(timeInSecs * MS_PER_SEC);

        switch (calField) {
            case Calendar.DATE:
                cal.add(Calendar.DATE, unit);
                break;
            case Calendar.WEEK_OF_YEAR:
                cal.add(Calendar.WEEK_OF_YEAR, unit);
                break;
            case Calendar.MONTH:
                cal.add(Calendar.MONTH, unit);
                break;
            case Calendar.YEAR:
                cal.add(Calendar.YEAR, unit);
                break;
        }

        if (resetToStartOfTheDay) {
            resetCalendarToStartOfTheDay(cal);
        }

        return cal;
    }

    public static Date convertFromTZoneToGMTEndOfDay(TimeZone timeZone, Date date) {
        LocalDateTime endDateTime = date.toInstant().atZone(ZoneId.systemDefault()).toLocalDate().atTime(LocalTime.MAX);
        return Date.from(endDateTime.atZone(ZoneId.of(timeZone.getID())).toInstant());
    }

    public static List<String> getCurrentMonthAndPreviousYearMonthsFromCurrentDate() throws ParseException {
        List<String> allDates = new ArrayList<>();
        LocalDate date = LocalDate.now();
        String maxDate = Month.of(date.getMonthValue() + 1).toString().substring(0, 3) + " " + date.getYear();
        SimpleDateFormat monthDate = new SimpleDateFormat("MMM yyyy");
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(monthDate.parse(maxDate));
        for (int i = 1; i <= 14; i++) {
            String monthName = monthDate.format(calendar.getTime());
            allDates.add(monthName);
            calendar.add(Calendar.MONTH, -1);
        }
        return allDates;
    }

    public static List<String> getCurrentQuarterAndPreviousYearQuartersFromCurrentDate() {
        List<String> quartersList = new ArrayList<>();
        Calendar cal = Calendar.getInstance();
        int currentMonth = cal.get(Calendar.MONTH);
        int currentYear = cal.get(Calendar.YEAR);
        int currentQuarterMonth = (currentMonth / 3) * 3;
        int nextQuarterMonth = (currentMonth / 3 + 1) * 3;
        if (nextQuarterMonth > 11) {
            nextQuarterMonth = 0;
            currentYear += 1;
        }
        quartersList.add(Month.of(nextQuarterMonth + 1).toString().substring(0, 3) + "-"
                + Month.of(nextQuarterMonth + 3).toString().substring(0, 3) + " " + currentYear);
        quartersList.add(Month.of(currentQuarterMonth + 1).toString().substring(0, 3) + "-"
                + Month.of(currentQuarterMonth + 3).toString().substring(0, 3) + " " + currentYear);

        for (int i = 0; i < 4; i++) {
            int prevQuarterMonth = currentQuarterMonth - 3;
            if (prevQuarterMonth < 0) {
                prevQuarterMonth = 9;
                currentYear -= 1;
            }
            quartersList.add(Month.of(prevQuarterMonth + 1).toString().substring(0, 3) + "-"
                    + Month.of(prevQuarterMonth + 3).toString().substring(0, 3) + " " + currentYear);
            currentQuarterMonth = prevQuarterMonth;
        }
        return quartersList;
    }

    public static SimpleDateFormat getMonthYearFormat() {
        SimpleDateFormat monthYearFormat = new SimpleDateFormat("MMM yyyy");
        return monthYearFormat;
    }

    public static String getIntervalByEpochAndGranularity(Long epochTime, TimeIntervalGranularity granularity) {
        switch (granularity) {
            case MONTH:
                LocalDate monthDate = Instant.ofEpochMilli(epochTime).atZone(ZoneId.systemDefault()).toLocalDate();
                return monthDate.format(DateTimeFormatter.ofPattern("MMM YYYY"));
            case QUARTER:
                LocalDate quarterDate = Instant.ofEpochMilli(epochTime).atZone(ZoneId.systemDefault()).toLocalDate();
                YearMonth yearMonth = YearMonth.from(quarterDate);

                int quarter = (yearMonth.getMonthValue() - 1) / 3 + 1;
                String startMonthAbbrev = YearMonth.of(yearMonth.getYear(), (quarter - 1) * 3 + 1).getMonth()
                        .getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
                String endMonthAbbrev = YearMonth.of(yearMonth.getYear(), quarter * 3).getMonth().getDisplayName(TextStyle.SHORT,
                        Locale.ENGLISH);

                return String.format("%s-%s %d", startMonthAbbrev, endMonthAbbrev, yearMonth.getYear());
            default:
                log.error("Invalid time interval granularity");
                return null;
        }
    }

    public static boolean isInCurrentWeek(Date date) {
        Calendar calendar = Calendar.getInstance();
        int currentWeek = calendar.get(Calendar.WEEK_OF_YEAR);
        calendar.setTime(date);
        int documentWeek = calendar.get(Calendar.WEEK_OF_YEAR);

        return currentWeek == documentWeek;
    }

    public static boolean isPrevMonth(Date date) {
        Calendar calendar = Calendar.getInstance();
        int currentMonth = calendar.get(Calendar.MONTH);
        calendar.setTime(date);
        int documentMonth = calendar.get(Calendar.MONTH);

        return currentMonth == documentMonth - 1;
    }

    public static boolean isInCurrentMonth(Date date) {
        Calendar calendar = Calendar.getInstance();
        int currentMonth = calendar.get(Calendar.MONTH);
        calendar.setTime(date);
        int documentMonth = calendar.get(Calendar.MONTH);

        return currentMonth == documentMonth;
    }

    public static boolean isPrevWeek(Date date) {
        Calendar calendar = Calendar.getInstance();
        int currentWeek = calendar.get(Calendar.WEEK_OF_YEAR);
        calendar.setTime(date);
        int documentWeek = calendar.get(Calendar.WEEK_OF_YEAR);

        return currentWeek == documentWeek - 1;
    }
}
