import React from "react";
import { Link } from "react-router-dom";

export const PrivacyPolicyZh: React.FC = () => {
  return (
    <>
      <section className="rounded-lg border border-border/80 bg-muted/40 px-4 py-3 text-xs text-muted-foreground">
        本中文版本仅供阅读参考；如与英文原版在含义或解释上存在任何差异，均以英文版为准。
      </section>

      <section className="space-y-3">
        <p className="text-muted-foreground">
          Better Memory
          位于加拿大并从加拿大运营。本隐私政策说明当你使用我们的网站和产品时，我们如何处理个人信息。本政策与我们的{" "}
          <Link
            to="/terms"
            className="text-foreground underline underline-offset-2 hover:no-underline"
          >
            服务条款
          </Link>
          一并适用。如你不同意本政策，请勿使用本服务。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">我们收集的信息</h2>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-foreground">账号与身份验证</h3>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>电子邮箱地址；若你使用 Google 登录，还包括 Google 提供的基本个人资料信息。</li>
            <li>
              若你使用邮箱与密码登录，我们会通过身份验证系统处理你的登录凭据；验证邮件与密码重置邮件将发送至你的邮箱。
            </li>
            <li>用于保持登录状态和保护账号安全的会话与安全数据。</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-foreground">你提供的内容</h3>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>你添加到笔记本中的文件与网页链接，以及从中提取或导入的文本内容。</li>
            <li>
              可选的 Google Drive 导入：当你使用 Drive 文件选择器或授权流程时，Google
              可能会向我们提供拉取你所选文件所需的文件标识与内容（仅限于你授权的只读访问权限）。
            </li>
            <li>
              存储在你工作区中的对话消息、笔记及生成内容（例如报告、闪卡、测验、思维导图、信息图、表格、音频概览、书面问答题、文献证据表及文献综述产出）。
            </li>
            <li>
              科研与发现活动数据，例如使用相关功能时产生的搜索词、文献综述筛选决策以及来自学术数据库的题录元数据。
            </li>
            <li>笔记本组织信息（文件夹、标题，以及在可用情况下的共享或协作设置）。</li>
            <li>
              你在对话中录制的语音输入。语音片段会发送用于转写并在转写完成后删除；转写后的文字与其他对话消息按相同方式处理。
            </li>
            <li>
              你从应用内提交的意见反馈与问题报告，以及附带的上下文信息（如所在页面、当前订阅方案与应用版本）。
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-foreground">使用情况、设备与账单信息</h3>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>用于运行功能、执行配额限制及提升可靠性的产品使用信号。</li>
            <li>托管式 Web 应用常见的技术数据，例如浏览器类型、基于 IP 推断的大致位置与时间戳。</li>
            <li>来自支付服务商的订阅状态与付款元数据；我们的服务器不存储完整的银行卡号。</li>
            <li>
              在手机 App
              中：若你允许通知，会收集推送通知令牌；此外还会收集崩溃、错误与性能诊断报告（设备型号、操作系统、应用版本与诊断详情；此类报告不与你的姓名或邮箱关联）。
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">我们如何使用信息</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>提供、保障本服务的安全并排查故障。</li>
          <li>处理并检索你的来源资料，以支持搜索、对话与各类内容生成功能。</li>
          <li>管理账号、订阅与用户支持请求。</li>
          <li>遵守适用法律并保护用户、我们自身及公众的合法权益。</li>
          <li>了解汇总使用趋势并改进产品（包括下文所述的网站分析）。</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">子处理方与第三方集成</h2>
        <p className="text-muted-foreground">
          我们委托第三方服务商代为处理数据，其各自的隐私政策亦同时适用。与当前产品实现直接相关的示例包括：
        </p>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <span className="text-foreground">Convex</span> —
            后端数据库、身份验证表、文件存储与服务端逻辑。
          </li>
          <li>
            <span className="text-foreground">Together AI</span> —
            用于对话与生成流程的大语言模型推理（会接收你的提问与来源文本）、音频概览的语音合成，以及上传音频与对话语音输入的语音转文字（通过
            Together 平台托管的模型提供）。
          </li>
          <li>
            <span className="text-foreground">OpenAI</span> —
            为来源与提问生成文本向量以支持搜索与检索，以及生成信息图图片。
          </li>
          <li>
            <span className="text-foreground">Voyage AI</span> —
            结合你的问题对检索到的文本片段进行相关性重排，提升搜索与对话质量。
          </li>
          <li>
            <span className="text-foreground">Mistral</span> — 为
            PDF、图片及部分学术论文提取路径提供光学字符识别（OCR）。
          </li>
          <li>
            <span className="text-foreground">Supadata</span> —
            抓取网页内容并获取部分第三方链接与媒体（例如 YouTube 及其他受支持平台）的字幕文本。
          </li>
          <li>
            <span className="text-foreground">Tavily</span> —
            在运行网页、新闻与财经发现功能时提供资料检索。
          </li>
          <li>
            <span className="text-foreground">OpenAlex、Semantic Scholar、PubMed 与 arXiv</span> —
            当你使用文献综述、深度研究或学术发现功能时提供学术论文元数据与检索（可能会发送你的检索词；返回数据通常为公开的题录信息）。
          </li>
          <li>
            <span className="text-foreground">Stripe</span> — 付款处理与订阅管理。
          </li>
          <li>
            <span className="text-foreground">Resend</span> —
            事务性邮件发送（登录验证码、密码重置等消息）。
          </li>
          <li>
            <span className="text-foreground">Google</span> — 在你使用 Google 登录或 Drive
            导入时提供 OAuth 登录与 Google API。
          </li>
          <li>
            <span className="text-foreground">Vercel</span> — 网站托管，以及用于使用量与性能统计的
            Vercel Analytics 和 Speed Insights。
          </li>
          <li>
            <span className="text-foreground">Cloudflare</span> —
            位于我们网站前端的内容分发网络与安全代理，会处理对网站的每次请求（包括你的 IP
            地址与请求详情）；我们也可能使用 Cloudflare Web Analytics 统计页面浏览量与性能。
          </li>
          <li>
            <span className="text-foreground">Google Analytics 与 Ahrefs Web Analytics</span> —
            网站使用情况统计（访问页面、来源引荐、大致地区、设备与浏览器类型）。
          </li>
          <li>
            <span className="text-foreground">Expo</span> — 通过 Apple 与 Google 推送服务向手机 App
            投递推送通知。
          </li>
          <li>
            <span className="text-foreground">Sentry</span> — 手机 App 的崩溃、错误与性能监控报告。
          </li>
        </ul>
        <p className="text-muted-foreground">
          你的提示词、检索到的原文片段及相关文本可能会被发送给模型服务商以生成回复。请勿提交机密信息或你无权与子处理方共享的数据。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">数据安全</h2>
        <p className="text-muted-foreground">
          我们在浏览器端使用 HTTPS 加密传输，实施与账号绑定的访问控制，并采用适用于托管式 SaaS
          产品的云端安全防护措施。但任何传输或存储方式都无法做到绝对安全，我们无法保证万无一失的绝对安全。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">数据保留与你的选择</h2>
        <p className="text-muted-foreground">
          我们会在你的账号处于活跃状态期间保留相关信息，并在之后出于备份、法律合规与争议解决需要保留有限时间。在产品功能允许的范围内，你可以直接在应用内删除多项内容（对话、来源、笔记本、生成物）。你也可以随时在应用内的账号菜单中选择「删除账号」永久注销账号；该操作将永久删除你的账号及其中的全部内容，并取消任何有效订阅。支付处理商依法必须留存的账单记录将按法律要求继续保存。如有其他隐私请求，请发邮件联系我们，我们将在合理时间内回复。
        </p>
        <p className="text-muted-foreground">
          当产品针对特定内容（例如部分生成材料）提供导出或下载功能时，你可以使用这些功能取回你的内容。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">Cookie、本地存储与分析统计</h2>
        <p className="text-muted-foreground">
          我们使用必要的 Cookie
          与类似技术来维持身份验证、偏好设置（如主题与界面语言）以及基本应用状态。我们的网站还会加载
          Google Analytics（通过 Cookie 统计访问情况）以及 Ahrefs Web Analytics、Vercel Analytics 和
          Cloudflare Web Analytics（用于统计页面浏览与性能）。你可以通过浏览器设置或 Google 提供的
          Analytics 停用浏览器插件来限制分析类 Cookie。本政策范围内不使用第三方广告 Cookie。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">未成年人保护</h2>
        <p className="text-muted-foreground">
          本服务不面向 13
          周岁以下儿童，我们亦不会明知而收集其个人信息。如果你认为我们无意中收集了相关数据，请联系我们，我们将及时采取适当措施。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">加拿大隐私法</h2>
        <p className="text-muted-foreground">
          如果你身处加拿大，我们对你个人信息的收集、使用和披露受适用加拿大隐私法律管辖，包括联邦《
          <span className="text-foreground">个人信息保护与电子文档法（PIPEDA）</span>
          》（在适用时）以及替代或并行适用的实质等效省级法律。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">跨境数据传输</h2>
        <p className="text-muted-foreground">
          我们的运营主体位于加拿大，但所使用的服务商（如主机托管、AI
          与支付服务）可能会在加拿大、美国及其他国家或地区处理或存储数据。使用本服务即表示你理解你的信息可能会被传输至当地法律与你所在司法辖区不同的地区。使用上述服务商时，我们将按照本政策所述措施保护你的信息。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">政策变更</h2>
        <p className="text-muted-foreground">
          我们可能会不时更新本隐私政策。更新时，我们会在本页面发布新版本并调整「最后更新」日期；如涉及重大变更，我们还会在适当情况下通过邮件或应用内消息通知你。
        </p>
      </section>

      <section className="space-y-3 border-t border-border pt-10">
        <h2 className="text-base font-semibold text-foreground">联系我们</h2>
        <p className="text-muted-foreground">
          有关隐私的疑问或请求，请联系：{" "}
          <a
            href="mailto:support@better-memory.com"
            className="text-foreground underline underline-offset-2 hover:no-underline"
          >
            support@better-memory.com
          </a>
        </p>
      </section>
    </>
  );
};
