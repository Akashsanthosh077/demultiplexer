
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {

    if (argc != 4) {
        return 1;
    }

    int d = atoi(argv[1]);
    int s1 = atoi(argv[2]);
    int s0 = atoi(argv[3]);

    if ((d != 0 && d != 1) ||
        (s1 != 0 && s1 != 1) ||
        (s0 != 0 && s0 != 1)) {
        return 1;
    }

    int y[4] = {0, 0, 0, 0};

    int selected = s1 * 2 + s0;
    y[selected] = d;

    printf("{\"y0\":%d,\"y1\":%d,"
           "\"y2\":%d,\"y3\":%d}",
           y[0], y[1], y[2], y[3]);

    return 0;
}
