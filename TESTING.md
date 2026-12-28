# Home Café Planner 測試與版本

使用 Node.js 24，在 repo 根目錄執行 `node --test tests/*.test.mjs`。不需另裝測試套件。

- 核對 150 款食譜、31 款輕盈替換版本及切回原版的資料，檢查份量、簡介、步驟、搜尋、同步計時和採購清單。
- 以模擬 Service Worker 驗證預快取檔案及快取清理。版本更新指令會同步更新 sw.js。發佈後可用手機重新開啟一次，再離線檢查食譜是否可讀。
- 輕盈替換份量是建議值。例如 b03 用蘋果汁和無糖梳打水各 80ml，b26 為 50ml 和 120ml，b08 用 1 茶匙糖漿。營養值沿用原有估算，測試只驗證資料一致性。

## 版本管理

每次提交 pull request 或更新 main，GitHub Actions 會執行測試及版本檢查。也可在 Actions 手動執行。工作流程只有讀取權限。

- `python3 .github/version.py` 會驗證 `VERSION` 和 `CHANGELOG.md`。版本格式為香港日期加當日修訂號，例如 `2026.12.28.1`。
- 準備新版本時執行 `python3 .github/version.py --bump "簡述改動"`。同日再更新會增加修訂號。將 VERSION、CHANGELOG.md 及 sw.js 連同變更一併提交。
- 合併後如要標記正式版本，先確認本機 main 已同步且測試通過。執行 `python3 .github/version.py --tag` 會在乾淨的 main 建立本機註釋標籤，拒絕覆寫同名標籤。確認後用 `git push origin "refs/tags/v$(cat VERSION)"` 單獨發佈該標籤。
