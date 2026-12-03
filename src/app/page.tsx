'use client';

import {
  CheckCircle,
  AlertTriangle,
  Copy,
  Send,
  Mail,
  Instagram,
  Lock,
  PlayCircle,
  Smartphone,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import YandexDiskIcon from "@/components/icons/yandex-disk-icon";
import { useToast } from "@/hooks/use-toast";

interface LessonItem {
  title: string;
  url: string;
}

const COURSE_LESSONS: LessonItem[] = [
  {
    title: "Урок 0",
    url: "https://www.youtube.com/embed/cpligk_Fao0",
  },
  {
    title: "Урок 1",
    url: "https://www.youtube.com/embed/ut5SXtXNnr4",
  },
  {
    title: "Урок 2",
    url: "https://www.youtube.com/embed/2R4EFjyb6yY",
  },
  {
    title: "Урок 3",
    url: "https://www.youtube.com/embed/JAFTES9cWrI",
  },
  {
    title: "Урок 4",
    url: "https://www.youtube.com/embed/pyh4UqOkh58",
  },
  {
    title: "Урок 5",
    url: "https://www.youtube.com/embed/ImeVXpSyQN4",
  },
  {
    title: "Урок 6",
    url: "https://www.youtube.com/embed/PtrQjTEZtmA",
  },
  {
    title: "Урок 7",
    url: "https://www.youtube.com/embed/7jOdkcyk40E",
  },
  {
    title: "Урок 8",
    url: "https://www.youtube.com/embed/k6ue3WkzPgY",
  },
  {
    title: "Урок 9",
    url: "https://www.youtube.com/embed/xoRkj8_50bQ",
  },
  {
    title: "Урок 10",
    url: "https://www.youtube.com/embed/j52GHns5VQw",
  },
  {
    title: "Урок 11",
    url: "https://www.youtube.com/embed/oWs6MpboPFQ",
  },
  {
    title: "Урок 12",
    url: "https://www.youtube.com/embed/csARI09sjBo",
  },
  {
    title: "Урок 13",
    url: "https://www.youtube.com/embed/K_xkmW7e6ZQ",
  },
  {
    title: "Урок 14",
    url: "https://www.youtube.com/embed/5phkVRmQ-WU",
  },
  {
    title: "Урок 15",
    url: "https://www.youtube.com/embed/ma0nrrkUOnM",
  },
  {
    title: "Урок 16",
    url: "https://www.youtube.com/embed/-XDNhb5GiNE",
  },
  {
    title: "Урок 17",
    url: "https://www.youtube.com/embed/2TuwtQ7gy_k",
  },
  {
    title: "Урок 18",
    url: "https://www.youtube.com/embed/f82ZVTn_aBE",
  },
];

const SOUNDS_APP_URL = "https://nikita318-creator.github.io/sounds_app_demo/";

const GoogleDriveIcon = () => (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="mr-2 h-5 w-5">
    <title>Google Drive</title>
    <path
      fill="currentColor"
      d="M16.35 17.55 12 24l-4.35-6.45-7.65.15L7.65 0h8.7l7.65 17.7-7.65-.15zM8.88 2.25 4.05 15.3l5.85.15L14.73 2.4l-5.85-.15z"
    />
  </svg>
);

export default function AccessPage() {
  const { toast } = useToast();
  const linkToCopy = "https://uvarovn771-blip.github.io/studio-success/";

  const handleCopyClick = () => {
    navigator.clipboard
      .writeText(linkToCopy)
      .then(() => {
        toast({
          description: (
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="font-semibold">Ссылка скопирована</span>
            </div>
          ),
          duration: 2000,
        });
      })
      .catch((err) => {
        console.error("Failed to copy link: ", err);
        toast({
          variant: "destructive",
          title: "Ошибка копирования",
          description: "Не удалось скопировать ссылку в буфер обмена.",
        });
      });
  };

  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <main className="flex-grow flex items-center justify-center p-4 sm:p-6">
        <Card className="w-full max-w-2xl shadow-2xl bg-card border-border/50">
          <CardHeader className="text-center p-6 sm:p-8">
            <div className="flex justify-center items-center gap-3">
              <CheckCircle className="h-8 w-8 text-primary" />
              <CardTitle className="text-3xl font-headline tracking-tight">Доступ предоставлен</CardTitle>
            </div>
            <p className="text-muted-foreground pt-2">
              Вам открыт доступ к материалам курса. Выберите удобную платформу или смотрите уроки прямо здесь — на этой странице:
            </p>
          </CardHeader>

          <CardContent className="space-y-6 p-6 sm:p-8 pt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button asChild className="w-full transition-transform hover:scale-105" size="lg" variant="outline">
                <a href="https://t.me/+A4gpebnr9L5lYjQ6" target="_blank" rel="noopener noreferrer">
                  <Send className="mr-2 h-5 w-5" /> Telegram
                </a>
              </Button>
              <Button asChild className="w-full transition-transform hover:scale-105" size="lg" variant="outline">
                <a
                  href="https://drive.google.com/drive/folders/1V_MkIJIShm_85Ep4bHfqUbESfgkGaXR8?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GoogleDriveIcon /> Google Drive
                </a>
              </Button>
              <Button asChild className="w-full transition-transform hover:scale-105" size="lg" variant="outline">
                <a href="https://disk.yandex.by/d/6iyl5QBDXLqKDw" target="_blank" rel="noopener noreferrer">
                  <YandexDiskIcon className="mr-2 h-5 w-5" /> Yandex Disk
                </a>
              </Button>
            </div>

            <Separator className="bg-border/50" />

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg border border-border/50">
                <Smartphone className="h-6 w-6 text-primary mt-0.5 shrink-0" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Два удобных формата занятий</h3>
                  <p className="text-sm text-muted-foreground">
                    Занимайтесь так, как комфортнее вам и ребёнку. В курсе показана классическая методика с подручными материалами — понадобятся только альбомный лист А4 и карандаши. Кроме того, вы можете подключить мобильное приложение: в нём ребёнок сможет в игровой форме самостоятельно тренировать звуки. Выбирайте любой формат или совмещайте оба — ссылку на приложение оставляю здесь:
                  </p>
                  <a
                    href={SOUNDS_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-mono text-accent hover:underline break-all"
                  >
                    <span>{SOUNDS_APP_URL}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg border border-border/50">
                <AlertTriangle className="h-6 w-6 text-destructive mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Предупреждение о безопасности</h3>
                  <p className="text-sm text-muted-foreground">
                    Пожалуйста, не делитесь этой ссылкой. Доступ предназначен только для личного использования. Передача ссылки другим лицам может привести к аннулированию вашего доступа без возмещения средств.
                  </p>
                </div>
              </div>

              <div
                className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg border border-border/50 cursor-pointer transition-colors hover:bg-muted/40"
                onClick={handleCopyClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleCopyClick()}
              >
                <Copy className="h-6 w-6 text-accent mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Сохраните вашу ссылку</h3>
                  <p className="text-sm text-muted-foreground">
                    Рекомендуем скопировать и сохранить эту уникальную ссылку доступа в закладки или заметки. Она — ваш постоянный ключ к материалам курса.
                    <br />
                    <span className="font-mono text-accent/80 break-all">{linkToCopy}</span>
                  </p>
                </div>
              </div>
            </div>

            {COURSE_LESSONS.length > 0 && (
              <>
                <Separator className="bg-border/50" />

                <section aria-label="Видеоуроки курса" className="space-y-5">
                  <div className="flex items-center gap-2.5">
                    <PlayCircle className="h-6 w-6 text-primary shrink-0" />
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">Видеоуроки курса</h2>
                  </div>

                  <div className="flex flex-col space-y-6">
                    {COURSE_LESSONS.map((lesson, index) => (
                      <div
                        key={`${lesson.title}-${index}`}
                        className="rounded-xl border border-border/50 bg-muted/20 p-4 space-y-3"
                      >
                        <div className="text-base font-medium text-foreground">{lesson.title}</div>
                        <div className="relative w-full overflow-hidden rounded-lg border border-border/50 bg-black aspect-video">
                          <iframe
                            src={lesson.url}
                            title={lesson.title}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            loading="lazy"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}
          </CardContent>
        </Card>
      </main>

      <footer className="w-full py-6 px-4 md:px-6 border-t border-border/50">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Доступ предоставлен. Все права защищены.</p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:uvarovn771@gmail.com" aria-label="Написать в поддержку">
                <Mail className="h-5 w-5 text-muted-foreground group-hover:text-foreground" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://www.instagram.com/defektologuvarova?igsh=NnJzaTd2OWdxNXdv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Профиль в Instagram"
              >
                <Instagram className="h-5 w-5 text-muted-foreground group-hover:text-foreground" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://sites.google.com/view/kursstanovlenierechi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Политика конфиденциальности"
              >
                <Lock className="h-5 w-5 text-muted-foreground group-hover:text-foreground" />
              </a>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}