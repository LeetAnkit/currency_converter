#include <iostream>
#include <vector>
#include <string>

#include <unordered_map>
using namespace std;

int n, lim, ans = 0;
vector<string> nm;
vector<int> sk;
unordered_map<string, int> idx;


vector<pair<int, int>> fr, rv;

void dfs(int i, vector<bool>& sel, int sum,    int cnt) {
    if (sum > lim) return;
    if (i == n) {
        for (auto& p : fr) {

            if (sel[p.first] != sel[p.second]) return;
        }
        for (auto& p : rv) {

            if (sel[p.first] && sel[p.second]) return;
        }
        ans = max(ans, cnt);
        return;
    }
    dfs(i + 1, sel, sum, cnt);
    sel[i] = true;

    dfs(i + 1, sel, sum + sk[i], cnt + 1);

    sel[i] = false;
}

int main() {
    cin >> n;
    nm.resize(n);

    sk.resize(n);


    for (int i = 0; i < n; i++) cin >> nm[i];

    for (int i = 0; i < n; i++) cin >> sk[i];

    for (int i = 0; i < n; i++) idx[nm[i]] = i;

    int f;
    cin >> f;
    fr.resize(f);
    for (int i = 0; i < f; i++) {
        string a, b;
        cin >> a >> b;


        fr[i] = {idx[a], idx[b]};
    }

    int r;
    cin >> r;
    rv.resize(r);

    for (int i = 0; i < r; i++) {
        string a, b;

        cin >> a >> b;
        rv[i] = {idx[a], idx[b]};
    }

    cin >> lim;
    vector<bool> sel(n, false);
    dfs(0, sel, 0, 0);

    cout << ans << endl;
    return 0;
}