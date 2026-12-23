class Solution {
public:
    bool canWinNim(int n) {
        return n % 4 != 0;
    }
};
#include <iostream>
int main() {
    std::cout << Solution().canWinNim(4) << std::endl;  // Output: 0
    return 0;
}