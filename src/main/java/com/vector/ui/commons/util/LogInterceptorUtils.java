// package com.vector.ui.commons.util;

// import java.io.PrintStream;
// import org.apache.logging.log4j.LogManager;
// import org.apache.logging.log4j.Logger;
// import org.apache.logging.log4j.Level;

// /**
//  * Utility to intercept System.out and System.err and redirect them to Log4j2.
//  * This ensures that logs which are not using a logger are still captured in the log files.
//  */
// public class LogInterceptorUtils {
//     private static final Logger stdoutLogger = LogManager.getLogger("System.out");
//     private static final Logger stderrLogger = LogManager.getLogger("System.err");

//     public static void intercept() {
//         System.setOut(new LoggingPrintStream(stdoutLogger, Level.INFO));
//         System.setErr(new LoggingPrintStream(stderrLogger, Level.ERROR));
//     }

//     private static class LoggingPrintStream extends PrintStream {
//         private final Logger logger;
//         private final Level level;

//         public LoggingPrintStream(Logger logger, Level level) {
//             super(System.out); // The output stream to which bytes will be written. We won't use it.
//             this.logger = logger;
//             this.level = level;
//         }

//         @Override
//         public void print(String s) {
//             logger.log(level, s);
//         }

//         @Override
//         public void println(String s) {
//             logger.log(level, s);
//         }

//         @Override
//         public void println(Object x) {
//             logger.log(level, String.valueOf(x));
//         }
        
//         @Override
//         public void write(byte[] buf, int off, int len) {
//             String s = new String(buf, off, len);
//             if (!s.trim().isEmpty()) {
//                 logger.log(level, s.trim());
//             }
//         }
//     }
// }
