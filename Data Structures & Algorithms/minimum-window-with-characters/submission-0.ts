class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if (t === '') return '';

        let countT = new Map();
        let window = new Map();

        for (let c of t) {
            countT.set(c, (countT.get(c) || 0) + 1);
        }

        let have = 0;
        let need = countT.size;

        let res = [-1, -1];
        let resLen = Infinity;

        let l = 0;

        for (let r = 0; r < s.length; r++) {
            let c = s[r];
            window.set(c, (window.get(c) || 0) + 1);

            if (countT.has(c) && countT.get(c) === window.get(c)) {
                have++;
            }


            while (have === need) {
                if (r - l + 1 < resLen) {
                    resLen = r - l + 1;
                    res = [l, r];
                }
                const e = s[l];
                window.set(e, window.get(e) - 1);
                if (countT.has(e) && countT.get(e) > window.get(e)) {
                    have--;
                }
                l++;
            }
        }


        return resLen === Infinity ? '' : s.slice(res[0], res[1] + 1);
    }
}
