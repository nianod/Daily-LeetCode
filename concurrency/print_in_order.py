# // 1114. Print in Order
 
# // Suppose we have a class:

# // public class Foo {
# //   public void first() { print("first"); }
# //   public void second() { print("second"); }
# //   public void third() { print("third"); }
# // }
# // The same instance of Foo will be passed to three different threads. Thread A will call first(), thread B will call second(), and thread C will call third(). Design a mechanism and modify the program to ensure that second() is executed after first(), and third() is executed after second().

# // Note:

# // We do not know how the threads will be scheduled in the operating system, even though the numbers in the input seem to imply the ordering. The input format you see is mainly to ensure our tests' comprehensiveness.   

from collections.abc import Callable
import threading

class Foo:
    def __init__(self):
        self.second_semaphore = threading.Semaphore(0)
        self.third_semaphore = threading.Semaphore(0)

    def first(self, printFirst: 'Callable[[], None]') -> None:
        printFirst()
        self.second_semaphore.release()

    def second(self, printSecond: 'Callable[[], None]') -> None:
        self.second_semaphore.acquire()
        printSecond()
        self.third_semaphore.release()

    def third(self, printThird: 'Callable[[], None]') -> None:
        self.third_semaphore.acquire()
        printThird()