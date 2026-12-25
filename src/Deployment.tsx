import { ArrowRight } from "lucide-react";
import { useT } from "./i18n";
import { SectionEyebrow } from "./shared";

const source = "https://github.com/privchat/privchat/blob/main/";
const paths = {
  server: ["README.md", "docs/GATE_MSG.md", "docs/REGIONAL_RAFT.md"],
  architecture: ["gate.example.toml", "raft.example.toml", "reports/gate-msg-acceptance.md"],
  tutorials: ["reports/gate-msg-capacity.md", "docs/REGIONAL_RAFT.md#本机复验", "docs/CALL_SERVER.md"],
};

const copy = {
  en: {
    server: {
      label: "Deployment",
      title: "Where should connections and writes live?",
      intro: "Place Gateway Server nodes near users around the world. One Message Server region owns writes. Cross-region message replication and automatic regional failover remain future work.",
      cards: [
        ["One process", "Start privchat with PostgreSQL and Redis. The same process accepts client connections, checks permissions and commits messages.", "Build locally"],
        ["Multiple Gateways", "Run privchat-gate at each ingress site. Direct users through DNS or your endpoint list. Each Gate forwards requests and device deliveries over a private TLS link to privchat-msg.", "Configure Gate and Msg"],
        ["Regional Raft cluster", "In an isolated environment, run 3, 5 or 7 voters with separate durable logs. This experimental mode supports shard migration, online voter replacement and snapshot recovery.", "Plan a cluster"],
      ],
    },
    architecture: {
      label: "Inside the cluster",
      title: "What happens after you send?",
      intro: "The client protocol stays the same when you split Gate and Msg. A connection can move to another Gate without moving the channel’s write authority.",
      cards: [
        ["Route the request", "Gate authenticates its link to Msg with its own identity and checks the certificate pin. It forwards the request to the regional coordinator. Gate holds no database credentials or votes.", "Gate configuration"],
        ["Commit the message", "Msg checks permissions and deduplicates retries. A Raft write succeeds after a majority durably logs it and the leader applies it in order. PostgreSQL can catch up asynchronously.", "Raft configuration"],
        ["Resume delivery", "Without a majority, commits stop. A coordinator change disconnects clients. After reconnecting, the SDK authenticates again, retries uncertain writes with the original key and fills gaps from channel PTS.", "Read the recovery tests"],
      ],
    },
    tutorials: {
      label: "Operator guides",
      title: "Test your deployment",
      intro: "Start with disposable data. Published results use local processes and loopback networking. Measure latency and capacity again between your actual sites.",
      cards: [
        ["Compare ingress paths", "Compare standalone and split delivery. Track tail latency, slow consumers and reconnect behavior before adding traffic.", "Capacity report"],
        ["Rehearse recovery", "Test leader loss and restart with the native WAL. Keep matching database backups and archives. PostgreSQL, Redis and object storage each need their own availability plan.", "Recovery runbook"],
        ["Enable calls", "Configure direct WebRTC calls and LiveKit group rooms separately. Test offline ringing with a push provider and physical devices.", "Call deployment guide"],
      ],
    },
  },
  cn: {
    server: {
      label: "部署选择",
      title: "接入点和消息数据分别放在哪里？",
      intro: "Gateway Server 可在全球多地部署，让用户就近接入。Message Server 在一个区域内统一处理写入。跨区域消息复制与自动跨区切换仍在规划中。",
      cards: [
        ["单进程起步", "准备 PostgreSQL 和 Redis，启动 privchat。一个进程即可接收客户端连接、校验权限并提交消息。", "本地构建"],
        ["多节点网关", "在各接入点运行 privchat-gate，通过 DNS 或入口列表引导用户连接。每个 Gate 通过内部 TLS 链路向 privchat-msg 转发请求，并将下行消息送达设备。", "配置 Gate 与 Msg"],
        ["区域内 Raft 集群", "在隔离环境部署 3、5 或 7 个投票节点，每个节点独立持久化日志。该实验模式支持分片迁移、在线替换投票节点和快照恢复。", "规划集群"],
      ],
    },
    architecture: {
      label: "集群内部",
      title: "按下发送后，消息经过哪些步骤？",
      intro: "拆分 Gate 与 Msg 后，客户端继续使用相同的协议。设备切换接入点时，频道的写入归属保持不变。",
      cards: [
        ["转发请求", "Gate 使用独立身份向 Msg 注册，校验证书公钥指纹，再把请求转给区域协调者。Gate 无需数据库凭据，也不参与投票。", "查看 Gate 配置"],
        ["提交消息", "Msg 检查权限并对重试去重。纳入 Raft 的写入，经多数派持久提交、Leader 顺序应用后才确认成功。PostgreSQL 可以异步追平。", "查看 Raft 配置"],
        ["恢复投递", "失去多数派时停止提交。协调者切换会断开连接，SDK 重连后重新认证，沿用原幂等键重试结果未知的写入，按频道 PTS 补齐消息。", "查看恢复测试"],
      ],
    },
    tutorials: {
      label: "运维指南",
      title: "验证你的部署",
      intro: "先在独立环境使用测试数据。已有报告基于本机进程和回环网络，跨站点延迟与容量需要在实际部署环境中复测。",
      cards: [
        ["对比接入方式", "对比单体和拆分部署的投递表现。接入真实流量前，检查尾延迟、慢客户端积压和重连结果。", "容量报告"],
        ["演练故障恢复", "使用原生 WAL 验证切主和重启。保留配套的数据库备份及归档，分别为 PostgreSQL、Redis 和对象存储配置高可用。", "恢复手册"],
        ["启用音视频通话", "分别配置单聊 WebRTC 与群聊 LiveKit 房间。接入推送服务后，在真机验证离线来电。", "通话部署指南"],
      ],
    },
  },
  tw: {
    server: {
      label: "部署選擇",
      title: "連線入口和訊息資料分別放在哪裡？",
      intro: "Gateway Server 可在全球多地部署，讓使用者就近連線。Message Server 在單一區域內統一處理寫入。跨區訊息複寫與自動跨區切換仍在規劃中。",
      cards: [
        ["從單一程序開始", "備妥 PostgreSQL 和 Redis，啟動 privchat。一個程序即可接受用戶端連線、檢查權限並提交訊息。", "在本機建置"],
        ["多節點閘道", "在各地執行 privchat-gate，透過 DNS 或端點清單引導連線。每個 Gate 經內部 TLS 連線將請求轉送給 privchat-msg，並將訊息送達裝置。", "設定 Gate 與 Msg"],
        ["區域內 Raft 叢集", "在隔離環境部署 3、5 或 7 個投票節點，各自保存持久日誌。此實驗模式支援分片遷移、線上替換投票節點和快照還原。", "規劃叢集"],
      ],
    },
    architecture: {
      label: "叢集內部",
      title: "按下傳送後，訊息經過哪些步驟？",
      intro: "拆分 Gate 與 Msg 後，用戶端沿用相同協定。裝置切換閘道時，頻道的寫入權歸屬維持不變。",
      cards: [
        ["轉送請求", "Gate 使用獨立身分向 Msg 註冊，驗證憑證公鑰指紋，再將請求轉送給區域協調者。Gate 無需資料庫憑證，也不參與投票。", "查看 Gate 設定"],
        ["提交訊息", "Msg 檢查權限並排除重複請求。納入 Raft 的寫入經多數節點持久提交、Leader 依序套用後才確認成功。PostgreSQL 可非同步追上進度。", "查看 Raft 設定"],
        ["恢復傳送", "失去多數票時停止提交。協調者切換會中斷連線，SDK 重新連線並驗證身分，沿用原冪等鍵重試結果未明的寫入，依頻道 PTS 補齊訊息。", "查看復原測試"],
      ],
    },
    tutorials: {
      label: "維運指南",
      title: "驗證你的部署",
      intro: "先在獨立環境使用測試資料。現有報告採用本機程序與迴路網路，跨站延遲和容量需要在實際部署環境重新測量。",
      cards: [
        ["比較連線方式", "比較單體與拆分部署的訊息傳送結果。導入實際流量前，檢查尾端延遲、慢速用戶端積壓和重新連線結果。", "容量報告"],
        ["演練故障復原", "使用原生 WAL 驗證主節點切換與重新啟動。保留配套的資料庫備份及封存，分別為 PostgreSQL、Redis 和物件儲存設定高可用性。", "復原手冊"],
        ["啟用語音與視訊通話", "分別設定雙人 WebRTC 與群組 LiveKit 房間。串接推播服務後，在實機驗證離線來電。", "通話部署指南"],
      ],
    },
  },
};

export function Deployment({ topic }: { topic: keyof typeof paths }) {
  const t = useT(copy)[topic];
  return (
    <section className="section" id="deployment">
      <div className="container split-heading">
        <div>
          <SectionEyebrow>{t.label}</SectionEyebrow>
          <h2>{t.title}</h2>
        </div>
        <p>{t.intro}</p>
      </div>
      <div className="container path-grid">
        {t.cards.map(([title, body, link], i) => (
          <article className="path-card" key={title}>
            <span>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{body}</p>
            <a href={source + paths[topic][i]} target="_blank" rel="noreferrer">
              {link}<ArrowRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
